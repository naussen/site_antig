import type { Metadata } from "next";
import { BrandLogo } from "@/components/brand/concursos-logo";
import Link from "next/link";
import { SITE_HOME_URL } from "@/lib/seo.mjs";

export const metadata: Metadata = {
  title: { default: "PRO Concursos", template: "%s | PRO Concursos" },
};

export default function InstitutionalLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <header className="border-b border-[var(--border)] bg-[var(--bg-card)] px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <Link href={SITE_HOME_URL} aria-label="Voltar à página inicial do PRO Concursos">
            <BrandLogo preload />
          </Link>
          <Link prefetch={false} href="/login" className="inline-flex min-h-11 items-center rounded-xl bg-[var(--action)] px-4 text-sm font-bold text-[var(--action-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Entrar</Link>
        </div>
      </header>
      <div className="flex-1">{children}</div>
      <footer className="border-t border-[var(--border)] bg-[var(--bg-card)] px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 PRO Concursos · proconcursos.com.br</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Links institucionais">
            <Link prefetch={false} href="/amostra" className="inline-flex min-h-11 items-center hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Amostra</Link>
            <Link prefetch={false} href="/guias" className="inline-flex min-h-11 items-center hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Guias</Link>
            <Link prefetch={false} href="/sobre" className="inline-flex min-h-11 items-center hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Sobre</Link>
            <Link prefetch={false} href="/metodologia-editorial" className="inline-flex min-h-11 items-center hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Metodologia</Link>
            <Link prefetch={false} href="/politica-de-ia" className="inline-flex min-h-11 items-center hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Política de IA</Link>
            <Link prefetch={false} href="/correcoes" className="inline-flex min-h-11 items-center hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Correções</Link>
            <Link prefetch={false} href="/termos" className="inline-flex min-h-11 items-center hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Termos</Link>
            <Link prefetch={false} href="/privacidade" className="inline-flex min-h-11 items-center hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Privacidade</Link>
            <Link prefetch={false} href="/suporte" className="inline-flex min-h-11 items-center hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Suporte</Link>
            <Link prefetch={false} href="/contato" className="inline-flex min-h-11 items-center hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Contato</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
