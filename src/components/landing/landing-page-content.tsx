import { BrandLogo } from "@/components/brand/concursos-logo";
import { FEATURED_GUIDES, OPEN_GUIDE_PATHS } from "@/lib/open-guides.mjs";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteStructuredData } from "@/components/seo/site-structured-data";
import { launchConfig } from "@/lib/launch-config";
import { LAUNCH_MONTHLY_PRICE_LABEL } from "@/lib/payments/launch-price";
import { LaunchInterestForm } from "./launch-interest-form";
import { StudySample } from "./study-sample";
import samples from "@/lib/study-samples.json";

const links = [
  ["/amostra", "Amostra gratuita"], ["/guias", "Guias de estudo"], ["/sobre", "Sobre"],
  ["/metodologia-editorial", "Metodologia editorial"], ["/termos", "Termos de uso"],
  ["/privacidade", "Privacidade"], ["/politica-de-ia", "Política de IA"],
  ["/correcoes", "Correções"], ["/suporte", "Suporte"], ["/contato", "Contato"],
];

export function LandingPageContent() {
  const open = Boolean(launchConfig());
  return (
    <div className="pro-resumos-shell min-h-screen bg-[var(--dashboard-bg)] text-[var(--text-primary)]">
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
          <div className="grid items-start gap-8 py-8 sm:py-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:py-16">
            <section>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                {open ? "Promoção de lançamento" : "Em breve · lançamento"}
              </p>
              <h1 className="mt-5 text-4xl font-black leading-[1.07] tracking-tight sm:text-6xl">
                Estude para concursos <em className="block text-[var(--accent)] not-italic">um mês grátis.</em>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-8">
                Experimente três seções do PRO Resumos. Leia o mesmo texto da área do assinante e teste o que aprendeu com os flashcards.
              </p>
              <p className="mt-5 max-w-md leading-7 text-[var(--text-secondary)]">
                Para ativar o mês grátis, entre com o Google e confirme um celular brasileiro por SMS. Um teste por conta e por número.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link prefetch={false} href={open ? "/login?next=/resumos/dashboard/assinatura" : "#aviso-lancamento"}
                  className="inline-flex min-h-12 items-center gap-3 rounded-md bg-[var(--text-primary)] px-5 font-bold text-[var(--bg-primary)] hover:underline">
                  {open ? "Começar meu mês grátis" : "Quero o aviso por e-mail"} <ArrowRight size={18} aria-hidden />
                </Link>
                <Link href="/amostra" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Ver as 3 amostras sem cadastro</Link>
              </div>
              <p className="mt-4 text-sm">Sem cartão. Sem cobrança automática.</p>
            </section>
            <StudySample sample={samples[0]} number={1} preview />
          </div>
          <section aria-labelledby="estudo-aberto" className="grid gap-6 border-t border-[var(--border)] py-10 md:grid-cols-2">
            <div>
              <h2 id="estudo-aberto" className="text-3xl font-bold tracking-tight">O que estudar hoje?</h2>
              <p className="mb-2 mt-5 leading-7">Guias gratuitos com questões comentadas</p>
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
              <nav aria-label="Amostras do acervo">
                <h3 className="mb-2 font-bold">Da área do assinante</h3>
                {samples.map(sample => (
                  <Link key={sample.id} href={"/amostra#" + sample.id}
                    className="flex min-h-11 items-center justify-between gap-3 border-b border-[var(--border)] py-3 hover:underline">
                    <span><span className="block text-sm text-[var(--text-secondary)]">{sample.discipline}</span>{sample.title}</span>
                    <ArrowRight className="shrink-0" size={17} aria-hidden />
                  </Link>
                ))}
              </nav>
              <div>
                <Link prefetch={false} href="/guias#roteiro" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">Plano de estudo de 30 minutos</Link>
                <p>Divida o tempo entre leitura, prática e revisão. Use o modelo de caderno de erros para decidir o que retomar amanhã.</p>
              </div>
            </div>
          </section>
          <section id="modulos" className="grid gap-6 border-y border-[var(--border)] py-10 md:grid-cols-2">
            <h2 className="text-3xl font-bold tracking-tight">E depois do mês grátis?</h2>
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
