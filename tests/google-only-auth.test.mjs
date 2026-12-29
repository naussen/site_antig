import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";

import {
  hasGoogleIdentity,
  hasRecentAdminMfa,
  hasGoogleSession,
  hasOAuthAuthentication,
} from "../src/lib/auth/google-only.mjs";
import { sanitizeOAuthCallbackUrl } from "../src/lib/auth/oauth-callback-url.mjs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("aceita somente usuários com provedor Google declarado", () => {
  assert.equal(hasGoogleIdentity(null), false);
  assert.equal(hasGoogleIdentity({ app_metadata: {} }), false);
  assert.equal(hasGoogleIdentity({ app_metadata: { providers: ["email"] } }), false);
  assert.equal(hasGoogleIdentity({ app_metadata: { providers: ["email", "google"] } }), true);
});

test("exige que a sessão atual tenha sido iniciada por OAuth", () => {
  const googleUser = { app_metadata: { providers: ["email", "google"] } };
  assert.equal(hasOAuthAuthentication({ amr: [{ method: "password" }] }), false);
  assert.equal(hasOAuthAuthentication({ amr: [{ method: "oauth" }] }), true);
  assert.equal(hasGoogleSession(googleUser, { amr: ["oauth", "totp"] }), true);
  assert.equal(hasGoogleSession(googleUser, { amr: ["password", "totp"] }), false);
});

test("login público e administrativo usam somente Google OAuth", () => {
  const publicLogin = read("../src/components/auth/login-form.tsx");
  const adminLogin = read("../src/components/auth/admin-login-form.tsx");
  const sources = `${publicLogin}\n${adminLogin}`;

  assert.match(publicLogin, /signInWithOAuth/);
  assert.match(adminLogin, /signInWithOAuth/);
  assert.match(sources, /provider:\s*["']google["']/);
  assert.doesNotMatch(
    sources,
    /signInWithPassword|signInWithOtp|\.signUp\(|resetPasswordForEmail|type=["']password["']/
  );
});

test("callback, proxy e guardas rejeitam sessões sem identidade Google", () => {
  for (const path of [
    "../src/app/auth/callback/route.ts",
    "../src/proxy.ts",
    "../src/app/dashboard/layout.tsx",
    "../src/lib/content-access.ts",
    "../src/lib/note-image-access.ts",
  ]) {
    assert.match(read(path), /hasGoogleSession/);
  }
});

test("remove artefatos OAuth da URL final sem apagar queries comuns", () => {
  assert.equal(
    sanitizeOAuthCallbackUrl(
      "https://proconcursos.com.br/resumos/dashboard/conta?code=temporario&next=%2Fresumos%2Fdashboard%2Fconta&state=oauth&tab=privacidade"
    ).toString(),
    "https://proconcursos.com.br/resumos/dashboard/conta?tab=privacidade"
  );
  assert.equal(
    sanitizeOAuthCallbackUrl(
      "https://proconcursos.com.br/resumos/dashboard/conta?state=estudo&tab=privacidade"
    ).toString(),
    "https://proconcursos.com.br/resumos/dashboard/conta?state=estudo&tab=privacidade"
  );
});

test("callback e proxy impedem cache e referer dos artefatos OAuth", () => {
  const callback = read("../src/app/auth/callback/route.ts");
  const proxy = read("../src/proxy.ts");

  for (const source of [callback, proxy]) {
    assert.match(source, /sanitizeOAuthCallbackUrl/);
    assert.match(source, /private, no-store, max-age=0/);
    assert.match(source, /Referrer-Policy/);
    assert.match(source, /no-referrer/);
    assert.match(source, /NextResponse\.redirect\([^;]+303\)/s);
  }
});

test("bootstrap administrativo não cria conta nem senha", () => {
  const bootstrap = read("../scripts/bootstrap-admin.mjs");
  assert.match(bootstrap, /hasGoogleIdentity/);
  assert.doesNotMatch(bootstrap, /randomBytes|createUser\(|password\s*:/);
});

test("área de conta não mantém componente de recuperação por senha", () => {
  assert.equal(
    existsSync(new URL("../src/app/dashboard/conta/password-recovery-button.tsx", import.meta.url)),
    false
  );
  assert.doesNotMatch(read("../src/app/dashboard/conta/page.tsx"), /PasswordRecovery|redefinir senha/i);
});

test("segundo fator vale por 24 horas desde o TOTP e não desde a renovação da sessão", () => {
  const now = 1_800_000_000;
  const claims = (timestamp, method = "mfa/totp") => ({
    aal: "aal2", iat: now, amr: [{ method: "oauth", timestamp: now }, { method, timestamp }],
  });
  assert.equal(hasRecentAdminMfa("aal2", claims(now - 86399), now), true);
  assert.equal(hasRecentAdminMfa("aal2", claims(now, "totp"), now), true);
  for (const time of [now - 86400, now - 90000, now + 1, String(now), null, undefined]) {
    assert.equal(hasRecentAdminMfa("aal2", claims(time), now), false);
  }
  assert.equal(hasRecentAdminMfa("aal1", claims(now), now), false);
  assert.equal(hasRecentAdminMfa("aal2", { ...claims(now), aal: "aal1" }, now), false);
  assert.equal(hasRecentAdminMfa("aal2", claims(now, "mfa/phone"), now), false);
  assert.equal(hasRecentAdminMfa("aal2", { aal: "aal2", amr: ["oauth", "totp"] }, now), false);
  assert.equal(hasRecentAdminMfa("aal2", null, now), false);
});
