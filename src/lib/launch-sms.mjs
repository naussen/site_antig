import { z } from "zod";

const mobile = /^(?:1[1-9]|2[12478]|3[1-578]|4[1-69]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])9\d{8}$/u;

export function brazilMobile(input) {
  if (typeof input !== "string" || input.length > 25) return null;
  const digits = input.replace(/[ ()-]/gu, "");
  const local = digits.startsWith("+55") ? digits.slice(3)
    : digits.length === 13 && digits.startsWith("55") ? digits.slice(2) : digits;
  return mobile.test(local) ? "+55" + local : null;
}

export const smsBody = z.strictObject({
  phone: z.string().max(25),
  code: z.string().regex(/^\d{6}$/u).optional(),
});

export async function verifySms(config, phone, check) {
  const endpoint = check ? "VerificationCheck" : "Verifications";
  const result = await fetch(
    "https://verify.twilio.com/v2/Services/" + config.service + "/" + endpoint,
    {
      method: "POST", redirect: "error", cache: "no-store",
      signal: AbortSignal.timeout(9000),
      headers: { Authorization: "Basic " + Buffer.from(config.account + ":" + config.auth).toString("base64") },
      body: new URLSearchParams(check
        ? { VerificationSid: check.sid, Code: check.code }
        : { To: phone, Channel: "sms" }),
    },
  );
  if (result.status === 429) return "limited";
  if (check && [400, 404].includes(result.status)) return "invalid";
  if (!result.ok) throw new Error("SMS indisponível");
  const data = await result.json();
  if (data.channel !== "sms" || data.to !== phone || data.service_sid !== config.service ||
      !/^VE[\da-f]{32}$/iu.test(data.sid)) return "invalid";
  if (check) return data.sid === check.sid && data.status === "approved" ? "approved" : "invalid";
  return data.status === "pending" ? data.sid : "invalid";
}
