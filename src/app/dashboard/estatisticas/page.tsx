import Link from "next/link";
import { ChartNoAxesCombined, ChevronRight } from "lucide-react";
import { DashboardBackLink } from "@/components/navigation/dashboard-back-link";
import { DashboardPageHero } from "@/components/dashboard/dashboard-page-hero";
import { requireContentAccess } from "@/lib/content-access";
import { loadStudentStats } from "@/lib/student-stats";

export const metadata = { title: "Estatísticas de estudo" };

function rate(correct: number, total: number) {
  return total ? Math.round(100 * correct / total) + "%" : "—";
}

export default async function StatisticsPage() {
  const { user, supabase } = await requireContentAccess();
  const stats = await loadStudentStats(supabase, user.id);
  const q = stats.questions;
  const indicators = [
    ["Seções marcadas como lidas", stats.read, "/dashboard"],
    ["Revisões com flashcards", stats.reviewed, "/dashboard"],
    ["Questões resolvidas", q?.answered_questions, "/dashboard/questoes?revisao=answered"],
    ["Questões para revisar", stats.marked, "/dashboard/questoes/revisar"],
    ["Erros na última tentativa", q?.error_notebook_count, "/dashboard/questoes?revisao=errors"],
    ["Notas", stats.notes, "/dashboard/notas"],
    ["Realces", stats.highlights, "/dashboard/realces"],
  ] as const;
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
      <DashboardBackLink />
      <DashboardPageHero icon={ChartNoAxesCombined} eyebrow="Área do aluno" title="Estatísticas de estudo"
        description="Acompanhe o que já leu, as revisões concluídas e os resultados das questões." />
      <div className="my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {indicators.map(([label, value, href]) => (
          <Link href={href} prefetch={false} key={label} className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 hover:border-[var(--accent)]">
            <span><strong className="block text-2xl text-[var(--text-primary)]">{value ?? "—"}</strong>{label}</span>
            <ChevronRight size={18} aria-hidden />
          </Link>
        ))}
      </div>
      <p className="text-sm leading-6 text-[var(--text-secondary)]">Revisões contam atividades de flashcards concluídas na rotina de estudos. Cada questão resolvida conta uma vez, mesmo quando você repete a tentativa.</p>
      {indicators.some(([, value]) => value == null) && <p role="status">Alguns dados estão indisponíveis. Os valores ausentes aparecem com um traço.</p>}
      {q && (
        <section className="mt-8">
          <h2 className="text-xl font-bold">Desempenho em questões</h2>
          <p className="my-3 leading-7">Você registrou {q.total_attempts} tentativas. Nos últimos 7 dias, acertou {q.correct_7d} de {q.attempts_7d}. Nos últimos 30 dias, acertou {q.correct_30d} de {q.attempts_30d}.</p>
          <p>Acerto na primeira tentativa · {rate(q.first_correct, q.answered_questions)}</p>
          <p>Acerto na última tentativa · {rate(q.latest_correct, q.answered_questions)}</p>
          <h3 className="mt-7 text-lg font-semibold">Última tentativa por disciplina</h3>
          {q.by_discipline.length === 0 && <p className="mt-3">Quando você responder às questões, os resultados por disciplina aparecerão aqui.</p>}
          {q.by_discipline.map(row => (
            <Link key={row.slug} href={"/dashboard/questoes?revisao=answered&disciplina=" + encodeURIComponent(row.slug)}
              className="flex flex-wrap justify-between gap-2 border-b border-[var(--border)] py-4 hover:underline">
              <span className="font-semibold">{row.name}</span>
              <span>{row.latest_correct} de {row.answered_questions} acertos · {rate(row.latest_correct, row.answered_questions)}</span>
            </Link>
          ))}
        </section>
      )}
    </main>
  );
}
