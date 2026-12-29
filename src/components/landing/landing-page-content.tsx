import { BrandLogo } from "@/components/brand/concursos-logo";
import { FEATURED_GUIDES, OPEN_GUIDE_PATHS } from "@/lib/open-guides.mjs";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteStructuredData } from "@/components/seo/site-structured-data";
import { launchConfig } from "@/lib/launch-config";
import { LAUNCH_MONTHLY_PRICE_LABEL } from "@/lib/payments/launch-price";
import { LaunchInterestForm } from "./launch-interest-form";
import { SampleQuestion } from "./sample-question";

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
            <Link prefetch={false} href="/login" className="inline-flex min-h-11 items-center gap-2 hover:underline">Entrar <ArrowRight size={16} aria-hidden /></Link>
          </nav>
        </header>
        <main>
          <div className="grid items-start gap-10 py-12 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
            <section>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                {open ? "Promoção de lançamento" : "Em breve · lançamento"}
              </p>
              <h1 className="mt-5 font-serif text-5xl leading-[1.03] tracking-tight sm:text-7xl">
                Estude para concursos <em className="block text-[var(--accent)]">um mês grátis.</em>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-8">
                Comece por Direito Constitucional. Leia o resumo, resolva a questão de certo ou errado e confira o comentário com a Constituição em mãos.
              </p>
              <p className="mt-5 max-w-md leading-7 text-[var(--text-secondary)]">
                A amostra é aberta. Para ativar o mês grátis, você precisa entrar com o Google e confirmar um celular brasileiro por SMS. Um teste por conta e por número.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link prefetch={false} href={open ? "/login?next=/resumos/dashboard/assinatura" : "#aviso-lancamento"}
                  className="inline-flex min-h-12 items-center gap-3 rounded-md bg-[var(--text-primary)] px-5 font-bold text-[var(--bg-primary)] hover:underline">
                  {open ? "Começar meu mês grátis" : "Quero o aviso por e-mail"} <ArrowRight size={18} aria-hidden />
                </Link>
                <Link href="/amostra" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Ler sem cadastro</Link>
              </div>
              <p className="mt-4 text-sm">Sem cartão. Sem cobrança automática.</p>
            </section>
            <QuestionsPreview />
          </div>
          <section aria-labelledby="estudo-aberto" className="grid gap-6 border-t border-[var(--border)] py-10 md:grid-cols-2">
            <div>
              <h2 id="estudo-aberto" className="font-serif text-4xl tracking-tight">O que estudar hoje?</h2>
              <p className="mb-2 mt-5 leading-7">Resumos gratuitos com questões comentadas</p>
              {FEATURED_GUIDES.map(guide => (
                <Link key={guide.path} prefetch={false} href={guide.path} className="flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
                  {guide.name} <ArrowRight aria-hidden size={16} />
                </Link>
              ))}
              <Link prefetch={false} href="/guias#resumos" className="flex min-h-11 items-center font-bold underline underline-offset-4">
                Ver os {OPEN_GUIDE_PATHS.length} resumos gratuitos
              </Link>
            </div>
            <div className="space-y-4 leading-7">
              <div>
                <Link href="/amostra" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">Soberania popular na Constituição</Link>
                <p>Confira o art. 1º e descubra por que uma palavra pode mudar o gabarito da questão.</p>
              </div>
              <div>
                <Link prefetch={false} href="/guias#roteiro" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">Plano de estudo de 30 minutos</Link>
                <p>Divida o tempo entre leitura, prática e revisão. Use o modelo de caderno de erros para decidir o que retomar amanhã.</p>
              </div>
            </div>
          </section>
          <section id="modulos" className="grid gap-6 border-y border-[var(--border)] py-10 md:grid-cols-2">
            <h2 className="font-serif text-4xl tracking-tight">E depois do mês grátis?</h2>
            <div className="space-y-3 leading-7">
              <p>O teste termina sozinho. Se quiser continuar, você pode assinar por <strong>{LAUNCH_MONTHLY_PRICE_LABEL} por mês</strong>, com renovação mensal.</p>
              <p>O plano inclui PRO Resumos, PROQuestões e PRO Legis.</p>
              <Link prefetch={false} href="/termos" className="inline-flex min-h-11 items-center underline underline-offset-4">Consultar os termos de uso</Link>
            </div>
          </section>
          {!open && <div className="mx-auto my-10 max-w-xl rounded-xl bg-[var(--dashboard-sidebar)] text-[var(--dashboard-sidebar-text)]"><LaunchInterestForm /></div>}
        </main>
        <footer className="flex flex-wrap gap-x-6 py-8 text-sm text-[var(--text-secondary)]">
          {links.map(([href, label]) => <Link prefetch={false} key={href} href={href} className="inline-flex min-h-11 items-center hover:underline">{label}</Link>)}
        </footer>
      </div>
    </div>
  );
}
