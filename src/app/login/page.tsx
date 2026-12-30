import { isStudyPath } from "@/lib/site-paths.mjs";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { hasGoogleSession, hasRecentAdminMfa } from "@/lib/auth/google-only.mjs";
import { resolveUserStartPath } from "@/lib/user-start-page.mjs";
import { sanitizeOAuthCallbackUrl } from "@/lib/auth/oauth-callback-url.mjs";
import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { ProLogoLink } from "@/components/brand/pro-logo";
import { isAllowedReturnPath } from "@/lib/return-paths.mjs";
import { SITE_HOME_URL } from "@/lib/seo.mjs";

export const metadata: Metadata = {
  title: "Entrar",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[]; error?: string | string[] }> }) {
  const query = await searchParams;
  const requestedNext = Array.isArray(query.next) ? query.next[0] : query.next;
  const errorCode = Array.isArray(query.error) ? query.error[0] : query.error;
  const returnTo = typeof requestedNext === "string" && isAllowedReturnPath(requestedNext)
    ? requestedNext
    : null;

  // Evita substituir a sessão já verificada por outra sessão OAuth de nível inicial.
  if (!errorCode) {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    if (user && !error) {
      const { data, error: claimsError } = await supabase.auth.getClaims();
      if (!claimsError && data?.claims.sub === user.id && hasGoogleSession(user, data.claims)) {
        if (user.app_metadata?.role === "admin" && !hasRecentAdminMfa(data.claims.aal, data.claims)) {
          redirect("/admin");
        }
        let destination = returnTo;
        if (!destination) {
          const { data: preferences } = await supabase
            .from("user_dashboard_preferences")
            .select("start_module, start_discipline")
            .eq("user_id", user.id)
            .maybeSingle();
          destination = resolveUserStartPath(preferences, user.user_metadata);
        }
        const url = sanitizeOAuthCallbackUrl(new URL(destination, SITE_HOME_URL));
        if (url.pathname === "/legis" || url.pathname.startsWith("/legis/")) {
          redirect(url.href);
        }
        // O Next adiciona /resumos. Evita ciclos com /login e /auth/callback.
        const path = url.pathname.replace(/^\/resumos\//u, "/");
        if (path === "/dashboard" || path.startsWith("/dashboard/") || (!path.startsWith("//") && isStudyPath(path))) {
          redirect(path + url.search + url.hash);
        }
        redirect("/dashboard");
      }
    }
  }

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <ProLogoLink
            href={SITE_HOME_URL}
            label="Voltar para a página inicial"
            size={44}
            variant="full"
            highPriority
            className="mb-4"
          />
          <h1
            className="text-2xl font-bold mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            {returnTo === "/resumos/dashboard/assinatura" ? "Um mês grátis" : "Bem-vindo de volta"}
          </h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            {returnTo === "/resumos/dashboard/assinatura" ? "Entre com o Google. Depois, confirme seu celular brasileiro por SMS para ativar o teste." : "Faça login para salvar seu progresso e anotações."}
          </p>
        </div>

        <LoginForm returnTo={returnTo} errorCode={errorCode ?? null} />
      </div>
    </main>
  );
}
