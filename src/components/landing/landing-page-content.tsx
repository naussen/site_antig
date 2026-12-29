import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteStructuredData } from "@/components/seo/site-structured-data";
import { launchConfig } from "@/lib/launch-config";
import { LAUNCH_MONTHLY_PRICE_LABEL } from "@/lib/payments/launch-price";
import { withSiteBasePath } from "@/lib/site-paths.mjs";
import { LaunchInterestForm } from "./launch-interest-form";
import { SampleQuestion } from "./sample-question";

function BrandLogo({ preload }: { preload: boolean }) {
  return (
    <span className="block w-36 sm:w-48">
      <Image src={withSiteBasePath("/brand/pro-concursos-logo-transparent.png")} alt="PRO Concursos"
        width={1200} height={350} preload={preload} className="pro-logo__light h-auto w-full" />
      <Image src={withSiteBasePath("/brand/pro-concursos-logo-dark.png")} alt="PRO Concursos"
        width={1200} height={350} className="pro-logo__dark h-auto w-full" />
    </span>
  );
}

function QuestionsPreview() {
  return (
    <aside className="min-w-0 border-t-2 border-[var(--text-primary)] bg-[var(--bg-card)] p-6 sm:p-9">
      <div className="mb-7 flex flex-wrap justify-between gap-2 border-b border-[var(--border)] pb-4 text-sm">
        <strong>PROQuestões</strong>
        <span>Direito Constitucional</span>
      </div>
      <SampleQuestion preview />
      <Link href="/amostra" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
        Ler o resumo e o artigo da Constituição <ArrowRight size={17} aria-hidden />
      </Link>
    </aside>
  );
}

const links = [
  ["/amostra", "Amostra gratuita"], ["/guias", "Guias de estudo"], ["/sobre", "Sobre"],
  ["/metodologia-editorial", "Metodologia editorial"], ["/termos", "Termos de uso"],
  ["/privacidade", "Privacidade"], ["/politica-de-ia", "Política de IA"],
  ["/correcoes", "Correções"], ["/suporte", "Suporte"], ["/contato", "Contato"],
];

export function LandingPageContent() {
  const open = Boolean(launchConfig());
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <SiteStructuredData />
      <div className="mx-auto max-w-6xl px-5 sm:px-9">
        <header className="flex items-center justify-between gap-3 border-b border-[var(--border)] py-5">
          <Link href="https://proconcursos.com.br/"><BrandLogo preload /></Link>
          <nav className="flex items-center gap-7 text-sm font-semibold">
            <Link href="/amostra" className="hidden hover:underline sm:block">Amostra gratuita</Link>
            <Link href="/login" className="inline-flex min-h-11 items-center gap-2 hover:underline">Entrar <ArrowRight size={16} aria-hidden /></Link>
          </nav>
        </header>
        <main>
          <div className="grid items-start gap-10 py-12 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
            <section>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                {open ? "Promoção de lançamento" : "Em breve · lançamento"}
              </p>
              <h1 className="mt-5 font-serif text-5xl leading-[1.03] tracking-tight sm:text-7xl">
                Um mês grátis<br /> para estudar <em className="block text-[var(--accent)]">com a gente.</em>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-8">
                Leia um resumo, resolva questões e consulte a lei enquanto revisa. Suas notas ficam junto do texto para a próxima leitura.
              </p>
              <p className="mt-5 max-w-md leading-7 text-[var(--text-secondary)]">
                Entre com o Google e confirme um celular brasileiro por SMS. Seu mês começa na confirmação. Um teste por conta e por número.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href={open ? "/login?next=/resumos/dashboard/assinatura" : "#aviso-lancamento"}
                  className="inline-flex min-h-12 items-center gap-3 rounded-md bg-[var(--text-primary)] px-5 font-bold text-[var(--bg-primary)] hover:underline">
                  {open ? "Começar meu mês grátis" : "Quero o aviso por e-mail"} <ArrowRight size={18} aria-hidden />
                </Link>
                <Link href="/amostra" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Ver amostra</Link>
              </div>
              <p className="mt-4 text-sm">Sem cartão. Sem cobrança automática.</p>
            </section>
            <QuestionsPreview />
          </div>
          <section id="modulos" className="grid gap-6 border-y border-[var(--border)] py-10 md:grid-cols-2">
            <h2 className="font-serif text-4xl tracking-tight">E depois do mês grátis?</h2>
            <div className="space-y-3 leading-7">
              <p>O teste termina sozinho. Se quiser continuar, você pode assinar por <strong>{LAUNCH_MONTHLY_PRICE_LABEL} por mês</strong>, com renovação mensal.</p>
              <p>O plano inclui PRO Resumos, PROQuestões e PRO Legis.</p>
              <Link href="/termos" className="inline-flex min-h-11 items-center underline underline-offset-4">Consultar os termos de uso</Link>
            </div>
          </section>
          {!open && <div className="mx-auto my-10 max-w-xl rounded-xl bg-[var(--dashboard-sidebar)] text-[var(--dashboard-sidebar-text)]"><LaunchInterestForm /></div>}
        </main>
        <footer className="flex flex-wrap gap-x-6 py-8 text-sm text-[var(--text-secondary)]">
          {links.map(([href, label]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center hover:underline">{label}</Link>)}
        </footer>
      </div>
    </div>
  );
}
