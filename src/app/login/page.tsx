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
