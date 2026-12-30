import { OPEN_GUIDES } from "@/lib/open-guides.mjs";
import Link from "next/link";
import { createPublicPageMetadata } from "@/lib/seo.mjs";

export const metadata = createPublicPageMetadata({
  title: "Guias de estudo e resumos grátis para concursos",
  description:
    "Estude Direito Administrativo, Constitucional e Tributário com resumos e questões comentadas. Use o roteiro de 30 minutos e o modelo de caderno de erros.",
  path: "/guias",
});

export default function GuidesPage() {
  const guides = Object.values(OPEN_GUIDES);
  const subjects = [...new Set(guides.map(guide => guide.subject))];
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">Conteúdo gratuito</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight">Guias de estudo para concursos</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">Escolha entre {guides.length} resumos gratuitos. Cada um traz um exemplo e duas questões comentadas para resolver sem cadastro.</p>

      <Link href="/amostra" className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
        Experimentar três seções e sete flashcards do PRO Resumos
      </Link>
      <section className="mt-8" aria-labelledby="resumos">
        <h2 id="resumos" className="font-serif text-3xl">Resumos por disciplina</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          {subjects.map(subject => (
            <section key={subject}>
              <h3 className="text-xl font-bold">{subject}</h3>
              <ul className="mt-3 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {guides.filter(guide => guide.subject === subject).map(guide => (
                  <li key={guide.path}>
                    <Link prefetch={false} href={guide.path} className="flex min-h-11 items-center py-3 leading-6 underline decoration-[var(--border)] underline-offset-4 hover:decoration-current">
                      {guide.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <section id="roteiro" className="mt-10 max-w-3xl scroll-mt-6" aria-labelledby="plano">
        <h2 id="plano" className="font-serif text-3xl">Como estudar para concursos em 30 minutos</h2>
        <ol className="mt-5 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {[
            ["0 a 5 min", "Escolha uma pergunta", "Em vez de tentar revisar toda a disciplina, escreva uma pergunta que você quer responder. Comece com esta pergunta sobre a Constituição. Como o povo exerce o poder?"],
            ["5 a 15 min", "Leia e tente explicar", "Leia o resumo uma vez. Cubra o texto e escreva a resposta em uma frase. Se travar, deixe um espaço em branco e siga em frente."],
            ["15 a 25 min", "Resolva uma questão", "Marque certo ou errado e justifique antes de abrir o comentário. Confira o artigo citado e complete o que faltou na sua frase."],
            ["25 a 30 min", "Prepare a revisão", "Anote o motivo do erro ou da dúvida. Se acertou por palpite, registre o que precisa confirmar. Se acertou e soube justificar, escolha outra pergunta para a próxima sessão."],
          ].map(([time, step, text]) => (
            <li key={time} className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr]">
              <span className="font-semibold tabular-nums">{time}</span>
              <div><h3 className="font-bold">{step}</h3><p className="mt-1 leading-7">{text}</p></div>
            </li>
          ))}
        </ol>
        <Link href="/amostra#soberania" className="mt-4 inline-flex min-h-11 items-center font-bold underline underline-offset-4">Revisar soberania popular e responder à questão</Link>
      </section>

      <section id="caderno-de-erros" className="mt-10 max-w-3xl scroll-mt-6 space-y-4 leading-7">
        <h2 className="font-serif text-3xl">Modelo de caderno de erros para concursos</h2>
        <p>Copie estas quatro linhas no seu caderno. Preencha uma ficha por dúvida. Na próxima sessão, cubra as três últimas linhas e tente resolver a primeira de memória.</p>
        <dl className="space-y-3 border-l-2 border-[var(--accent)] pl-5">
          <div><dt className="font-bold">Pergunta</dt><dd>Como o povo exerce o poder, segundo o art. 1º da Constituição?</dd></div>
          <div><dt className="font-bold">Onde me confundi</dt><dd>Li depressa e deixei passar a palavra “exclusivamente”.</dd></div>
          <div><dt className="font-bold">Onde conferir</dt><dd>Constituição Federal, art. 1º, parágrafo único. Comparar minha resposta com o trecho que começa em “por meio de”.</dd></div>
          <div><dt className="font-bold">Próxima revisão</dt><dd>Amanhã, antes de abrir o resumo, explicar as duas formas de exercício do poder.</dd></div>
        </dl>
      </section>

      <section className="mt-10" aria-labelledby="guias-publicados">
        <h2 id="guias-publicados" className="text-2xl font-extrabold">Leitura complementar em revisão</h2>
        <article className="mt-5 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow)] sm:p-8">
          <p className="text-sm font-bold text-[var(--accent)]">Método de estudo</p>
          <h3 className="mt-2 text-2xl font-extrabold">Como estudar por resumos sem ficar apenas na leitura</h3>
          <p className="mt-4 max-w-3xl leading-7 text-[var(--text-secondary)]">Um roteiro para usar o resumo como mapa, testar a lembrança sem consultar o texto e transformar erros em prioridades de revisão.</p>
          <Link href="/guias/como-estudar-por-resumos" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-[var(--action)] px-5 font-bold text-[var(--action-foreground)]">Ler a versão preliminar</Link>
        </article>
      </section>

      <aside className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 text-sm leading-6 text-[var(--text-secondary)]">
        <p><strong className="text-[var(--text-primary)]">Transparência:</strong> os resumos por disciplina foram elaborados com apoio de IA e passaram por revisão automatizada com base nas fontes oficiais indicadas. Consulte a <Link href="/metodologia-editorial" className="font-bold text-[var(--accent)] underline underline-offset-4">metodologia editorial</Link> e a <Link href="/politica-de-ia" className="font-bold text-[var(--accent)] underline underline-offset-4">política de IA</Link>.</p>
      </aside>
    </main>
  );
}
