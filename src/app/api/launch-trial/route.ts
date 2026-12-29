import { createHmac } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { hasGoogleSession } from "@/lib/auth/google-only.mjs";
import { isSameOriginRequest } from "@/lib/same-origin.mjs";
import { readJsonBodyLimited, RequestBodyError } from "@/lib/request-body.mjs";
import { launchConfig } from "@/lib/launch-config";
import { brazilMobile, smsBody, verifySms } from "@/lib/launch-sms.mjs";
import type { LaunchSmsStep } from "@/types/database";

function reply(status: number) {
  return new Response(null, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return reply(403);
  const config = launchConfig();
  if (!config) return reply(503);
  try {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) return reply(401);
    const claims = await supabase.auth.getClaims();
    const google = user.identities?.find(identity => identity.provider === "google")?.id;
    if (!google || claims.error || claims.data?.claims.sub !== user.id ||
        !hasGoogleSession(user, claims.data.claims) || user.app_metadata.role === "admin") return reply(403);

    const body = smsBody.safeParse(await readJsonBodyLimited(request, 512));
    if (!body.success) return reply(400);
    const phone = brazilMobile(body.data.phone);
    if (!phone) return reply(400);

    const userId = user.id;
    const admin = createAdminClient();
    const hash = (value: string) => createHmac("sha256", config.secret).update(value).digest("hex");
    async function step(action: LaunchSmsStep["p_step"], sid?: string, ref?: string): Promise<string> {
      const args: LaunchSmsStep = {
        p_step: action, p_user: userId, p_google: hash("google:" + google),
        p_phone: hash("sms:" + phone), p_request: ref, p_sid: sid,
      };
      const { data, error } = await admin.rpc("launch_sms_step", args);
      if (error || typeof data !== "string") throw new Error("Etapa indisponível");
      return data;
    }

    const code = body.data.code;
    const reservation = await step(code ? "check" : "reserve");
    if (reservation === "denied") return reply(409);
    if (reservation === "limited") return reply(429);
    if (reservation === "expired") return reply(410);
    const result = await verifySms(config, phone, code ? { sid: reservation, code } : undefined);
    if (result === "limited") return reply(429);
    if (code) {
      if (result !== "approved") return reply(422);
      return reply(await step("approve", reservation) === "approved" ? 204 : 409);
    }
    if (result === "invalid") return reply(503);
    return reply(await step("sent", result, reservation) === "sent" ? 204 : 503);
  } catch (error) {
    return reply(error instanceof RequestBodyError ? error.status : 503);
  }
}
