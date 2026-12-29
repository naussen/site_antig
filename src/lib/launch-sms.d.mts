import type { ZodType } from "zod";
export type SmsConfig = { account: string; auth: string; service: string; secret: string };
export function brazilMobile(input: unknown): string | null;
export const smsBody: ZodType<{ phone: string; code?: string }>;
export function verifySms(config: SmsConfig, phone: string, check?: { sid: string; code: string }): Promise<string>;
