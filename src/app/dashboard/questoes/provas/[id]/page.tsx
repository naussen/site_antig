import Link from "next/link";
import { notFound } from "next/navigation";
import { requireContentAccess } from "@/lib/content-access";
import { examIndexes, examQuestionLabel } from "../../exams-catalog.mjs";
import { loadExamCatalog } from "../../exam-loader";

interface ExamPageProps {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ q?: string | string[] }>;
}

export default async function ExamPage({ params, searchParams }: ExamPageProps) {
  const access = await requireContentAccess();
  const { id } = await params;
  const match = /^(caderno-)?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/iu.exec(id);
  if (!match) notFound();
  const notebookId = match[1] ? match[2].toLowerCase() : undefined;

  const query = await searchParams;
  const term = typeof query?.q === "string" ? query.q.trim().slice(0, 200) : "";
  const backParams = new URLSearchParams({ inicio: "provas" });
  if (term) backParams.set("q", term);
  const backHref = `/dashboard/questoes?${backParams}`;
  const catalog = await loadExamCatalog(access, notebookId);
  const exam = examIndexes(catalog).find((group) => notebookId
    ? group.indexId === "caderno-" + notebookId
    : group.questions.some((question) => question.external_id && question.id === id));
  if (!exam) notFound();

  return (
    <main className="mx-auto w-full min-w-0 max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <Link prefetch={false} href={backHref} className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)] underline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
        Voltar às provas anteriores
      </Link>
      <header className="mt-4 min-w-0">
        <h1 className="break-words text-2xl font-bold text-[var(--text-primary)]">{exam.institution} — {exam.position}</h1>
        <p className="mt-2 break-words text-sm text-[var(--text-secondary)]">
          {exam.board} · {exam.year ?? "Ano não informado"}{exam.notebook ? ` · Caderno ${exam.notebook}` : ""}
        </p>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {exam.questions.length} {exam.questions.length === 1 ? "questão disponível" : "questões disponíveis"}. Este índice reúne o conteúdo disponível no site e pode representar apenas parte da prova.
        </p>
      </header>
      <nav aria-label="Índice de questões da prova" className="mt-6 border-y border-[var(--border)] py-4">
        <ol className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {exam.questions.map((question, index) => (
            <li key={question.id} className="min-w-0">
              <Link prefetch={false} href={`/dashboard/questoes?${new URLSearchParams({ id: question.id })}`} className="inline-flex min-h-11 w-full items-center break-words rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
                {question.number ? `Questão ${question.number}` : examQuestionLabel(question.external_id ?? "", index + 1)}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </main>
  );
}
