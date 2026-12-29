import "server-only";
import type { SmsConfig } from "./launch-sms.mjs";

export function launchConfig(): SmsConfig | null {
  const account = process.env.TWILIO_ACCOUNT_SID;
  const auth = process.env.TWILIO_AUTH_TOKEN;
  const service = process.env.TWILIO_VERIFY_SERVICE_SID;
  const secret = process.env.LAUNCH_TRIAL_HMAC_SECRET;
  if (process.env.LAUNCH_TRIAL_ENABLED !== "true" || !process.env.SUPABASE_SERVICE_ROLE_KEY ||
      !account || !/^AC[0-9a-f]{32}$/i.test(account) || !auth ||
      !service || !/^VA[0-9a-f]{32}$/i.test(service) || !secret || secret.length < 32) return null;
  return { account, auth, service, secret };
}
