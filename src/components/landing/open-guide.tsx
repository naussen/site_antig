import Link from "next/link";
import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import { getPublicUrl, SITE_HOME_URL, SITE_NAME } from "@/lib/seo.mjs";
import { serializeJsonLd } from "@/lib/json-ld.mjs";

type GuideProps = {
  guide: (typeof OPEN_GUIDES)[keyof typeof OPEN_GUIDES];
  reference: string;
  source: string;
  lead: string;
  sections: [string, string][];
  example: string;
  questions: [string, boolean, string][];
};

export function OpenGuide({ guide, reference, source, lead, sections, example, questions }: GuideProps) {
  const subject = Object.values(OPEN_GUIDES).filter(item => item.subject === guide.subject);
  const index = subject.findIndex(item => item.path === guide.path);
  const related = [subject[(index + subject.length - 1) % subject.length], subject[(index + 1) % subject.length]];
  const resource = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: guide.title,
    description: guide.description,
    about: guide.name,
    url: getPublicUrl(guide.path),
    citation: source,
    inLanguage: "pt-BR",
    isAccessibleForFree: true,
    learningResourceType: "Resumo com questões comentadas",
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_HOME_URL },
  };
  return (
    <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-16">
      <script type="application/ld+json">{serializeJsonLd(resource)}</script>
      <nav aria-label="Caminho da página" className="flex flex-wrap items-center gap-2 text-sm">
        <Link href={SITE_HOME_URL} className="inline-flex min-h-11 items-center underline">Início</Link>
        <span aria-hidden>/</span>
        <Link href="/guias" className="inline-flex min-h-11 items-center underline">Guias para concursos</Link>
      </nav>
      <article>
        <header className="mt-6 border-b border-[var(--border)] pb-8">
          <p className="text-sm font-semibold text-[var(--text-secondary)]">{guide.subject} · Resumo gratuito</p>
          <h1 className="mt-3 font-serif text-3xl [overflow-wrap:anywhere] leading-tight tracking-tight sm:text-5xl">{guide.title}</h1>
          <p className="mt-5 text-lg leading-8">{lead}</p>
          <a href="#questoes" className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4">Ir às questões comentadas</a>
        </header>
        {sections.map(([title, body]) => (
          <section key={title} className="mt-8">
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-2 leading-8">{body}</p>
          </section>
        ))}
        <aside className="my-9 border-l-2 border-[var(--accent)] bg-[var(--accent-soft)] p-5">
          <h2 className="font-bold">Exemplo de prova</h2>
          <p className="mt-2 leading-7">{example}</p>
        </aside>
        <section id="questoes" className="scroll-mt-6">
          <h2 className="font-serif text-3xl">Certo ou errado?</h2>
          <p className="mt-3 leading-7">Julgue cada afirmação antes de abrir o comentário.</p>
          <ol className="mt-4 list-decimal divide-y divide-[var(--border)] pl-5">
            {questions.map(([statement, correct, comment], i) => (
              <li key={statement} className="py-4 pl-1 leading-7">
                {statement}
                <details className="mt-1">
                  <summary className="min-h-11 cursor-pointer py-2 font-semibold underline underline-offset-4">Gabarito da questão {i + 1}</summary>
                  <p className="mt-2">{correct ? "Certo" : "Errado"}. {comment}</p>
                </details>
              </li>
            ))}
          </ol>
        </section>
        <footer className="mt-5 space-y-3 border-t border-[var(--border)] pt-6 text-sm leading-6">
          <p>Fonte oficial · <a href={source} className="underline underline-offset-4">{reference}</a></p>
          <p>Resumo e questões autorais elaborados com apoio de IA. Revisão editorial e conferência legal automatizadas em <time dateTime="2026-12-29">29/12/2026</time>. <Link href="/contato" className="underline">Informar um erro</Link></p>
        </footer>
      </article>
      <nav className="mt-10" aria-label="Outros resumos">
        <h2 className="font-serif text-2xl">Continue revisando</h2>
        {related.map(other => (
          <Link key={other.path} prefetch={false} href={other.path} className="flex min-h-11 items-center underline underline-offset-4">{other.title}</Link>
        ))}
        <Link href="/guias#resumos" className="flex min-h-11 items-center font-semibold underline">Todos os resumos gratuitos</Link>
        <Link href="/guias#caderno-de-erros" className="flex min-h-11 items-center underline underline-offset-4">Montar meu caderno de erros</Link>
        <Link href="/login" prefetch={false} className="mt-4 inline-flex min-h-11 items-center rounded-md bg-[var(--text-primary)] px-5 font-semibold text-[var(--bg-primary)]">Entrar na área do assinante</Link>
      </nav>
    </main>
  );
}
