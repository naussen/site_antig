import Link from "next/link";
import { SampleQuestion } from "@/components/landing/sample-question";
import { serializeJsonLd } from "@/lib/json-ld.mjs";
import { createPublicPageMetadata, getPublicUrl, SITE_HOME_URL } from "@/lib/seo.mjs";

const OFFICIAL_SOURCE_URL = "https://www.tse.jus.br/legislacao/codigo-eleitoral/constituicao-federal/constituicao-da-republica-federativa-do-brasil";

export const metadata = createPublicPageMetadata({
  title: "Soberania popular na CF de 1988 — resumo e questão",
  description: "Revise soberania popular no art. 1º da Constituição Federal. Leia o resumo e responda a uma questão de Direito Constitucional comentada, sem cadastro.",
  path: "/amostra",
});

const resource = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: metadata.title,
  description: metadata.description,
  inLanguage: "pt-BR",
  url: getPublicUrl("/amostra"),
  isAccessibleForFree: true,
  learningResourceType: "Resumo e questão comentada",
  about: "Soberania popular",
  citation: OFFICIAL_SOURCE_URL,
  publisher: { "@type": "Organization", name: "PRO Concursos", url: SITE_HOME_URL },
};

export default function SamplePage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <script type="application/ld+json">{serializeJsonLd(resource)}</script>
      <nav aria-label="Navegação estrutural" className="text-sm text-[var(--text-muted)]">
        <Link href={SITE_HOME_URL} className="inline-flex min-h-11 items-center rounded hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Início</Link>
        <span aria-hidden="true"> / </span>
        <span>Amostra gratuita</span>
      </nav>
      <article className="mt-5">
        <header>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Direito Constitucional · acesso aberto</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Soberania popular: de onde vem o poder e como ele é exercido</h1>
          <p className="mt-5 text-lg leading-8 text-[var(--text-secondary)]">Leia uma síntese, confira o texto constitucional e responda a uma questão com comentário imediato. Sem cadastro e sem pagamento.</p>
        </header>

        <div className="mt-9 space-y-9">
          <section aria-labelledby="sample-summary-title">
            <h2 id="sample-summary-title" className="text-2xl font-extrabold">Resumo do dispositivo</h2>
            <p className="mt-4 leading-8 text-[var(--text-secondary)]">A Constituição afirma que todo o poder emana do povo. O mesmo dispositivo prevê duas formas de exercício: por meio de representantes eleitos ou diretamente, sempre nos termos da Constituição.</p>
            <p className="mt-4 rounded-xl border-l-4 border-[var(--accent)] bg-[var(--accent-soft)] p-4 leading-7">Ponto de atenção: o texto não limita o exercício do poder à representação. A alternativa “ou diretamente” também faz parte da regra.</p>
          </section>

          <section aria-labelledby="sample-law-title">
            <h2 id="sample-law-title" className="text-2xl font-extrabold">Confira a literalidade</h2>
            <p className="mt-3 text-sm text-[var(--text-muted)]">Constituição Federal de 1988 · art. 1º, parágrafo único</p>
            <blockquote className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 font-serif text-lg leading-8 sm:p-6">
              Parágrafo único. Todo o poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente, nos termos desta Constituição.
            </blockquote>
            <p className="mt-4 text-sm leading-6 text-[var(--text-muted)]">Fonte: <a href={OFFICIAL_SOURCE_URL} className="rounded font-bold text-[var(--accent)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Constituição Federal no portal oficial do TSE</a>. Texto conferido nessa fonte em <time dateTime="2026-11-14">14/11/2026</time>.</p>
          </section>

          <SampleQuestion />

          <section aria-labelledby="sample-next-title" className="border-t border-[var(--border)] pt-8">
            <h2 id="sample-next-title" className="text-2xl font-extrabold">Como revisar esta questão</h2>
            <p className="mt-4 leading-7 text-[var(--text-secondary)]">Feche o texto e tente explicar as duas formas de exercício do poder. Depois, volte ao enunciado e identifique a palavra que muda a resposta. Suas respostas nesta página não são salvas.</p>
            <p className="mt-4 leading-7">Se precisar rever o tema, use o <Link href="/guias#caderno-de-erros" className="font-bold underline underline-offset-4">modelo de caderno de erros para concursos</Link>.</p>
            <a href={SITE_HOME_URL} className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-[var(--action)] px-5 font-bold text-[var(--action-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">Conhecer o mês grátis</a>
          </section>
        </div>

        <footer className="mt-10 border-t border-[var(--border)] pt-6 text-sm leading-6 text-[var(--text-muted)]">
          <p>Amostra autoral elaborada com apoio de IA e conferência automatizada da literalidade na fonte indicada. Não é questão de banca nem revisão jurídica especializada.</p>
          <p className="mt-3">Consulte a <Link href="/metodologia-editorial" className="rounded font-bold text-[var(--accent)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">metodologia editorial</Link> ou <Link href="/contato" className="rounded font-bold text-[var(--accent)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">informe um erro</Link>.</p>
        </footer>
      </article>
    </main>
  );
}
