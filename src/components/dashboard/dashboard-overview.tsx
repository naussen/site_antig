import Link from "next/link";
import { ArrowUpRight, BarChart3, BookCheck, BookmarkCheck, CircleAlert, Highlighter, ListChecks, RotateCcw, StickyNote } from "lucide-react";
import type { QuestionStatsResult } from "@/types/database";

export type DashboardStats = {
  read: number | null;
  reviewed: number | null;
  notes: number | null;
  highlights: number | null;
  marked: number | null;
  questions: QuestionStatsResult | null;
};

function count(value: number | null | undefined) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value.toLocaleString("pt-BR") : "—";
}

export function DashboardOverview({ stats }: { stats: DashboardStats }) {
  const metrics = [
    { label: "Seções lidas", value: stats.read, icon: BookCheck },
    { label: "Revisões com flashcards", value: stats.reviewed, icon: RotateCcw },
    { label: "Questões resolvidas", value: stats.questions?.answered_questions, icon: ListChecks },
    { label: "Tentativas registradas", value: stats.questions?.total_attempts, icon: BarChart3 },
  ];
  const materials = [
    { title: "Minhas NOTAS", description: "Suas ideias e anotações, prontas para retomar.", value: stats.notes, singular: "anotação", unit: "anotações", href: "/dashboard/notas", icon: StickyNote },
    { title: "Meus realces", description: "Reencontre os trechos que você destacou.", value: stats.highlights, singular: "realce", unit: "realces", href: "/dashboard/realces", icon: Highlighter },
    { title: "REVISAR!", description: "Questões que você marcou para voltar depois.", value: stats.marked, singular: "questão marcada", unit: "questões marcadas", href: "/dashboard/questoes/revisar", icon: BookmarkCheck },
    { title: "Caderno de erros", description: "Pratique as questões com erro na última tentativa.", value: stats.questions?.error_notebook_count, singular: "questão", unit: "questões", href: "/dashboard/questoes?revisao=errors", icon: CircleAlert },
  ];
  const incomplete = Object.values(stats).some((value) => value === null);

  return (
    <>
      <section aria-labelledby="dashboard-statistics-title" className="mt-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 id="dashboard-statistics-title" className="text-sm font-bold text-[var(--text-secondary)]">Seu estudo em números</h2><Link href="/dashboard/estatisticas" className="inline-flex items-center gap-1.5 rounded-md text-xs font-bold text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">Ver estatísticas<ArrowUpRight size={14} aria-hidden="true" /></Link></div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {metrics.map(({ label, value, icon: Icon }) => <div key={label} className="flex min-w-0 items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5"><Icon size={19} aria-hidden="true" className="mt-1 shrink-0 text-[var(--accent)]" /><div className="min-w-0"><strong className="block break-words text-2xl font-black tabular-nums text-[var(--text-primary)]">{count(value)}</strong><span className="mt-1 block text-xs leading-5 text-[var(--text-secondary)]">{label}</span></div></div>)}
        </div>
        <p className="mt-2 text-xs leading-5 text-[var(--text-muted)]">Histórico da sua conta. Revisões contam atividades concluídas com flashcards.{incomplete ? " Indicadores com — estão temporariamente indisponíveis." : ""}</p>
      </section>

      <section aria-labelledby="dashboard-materials-title" className="mt-7">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2"><h2 id="dashboard-materials-title" className="text-lg font-black text-[var(--text-primary)]">Seu material de revisão</h2><span className="text-xs text-[var(--text-secondary)]">O que merece sua atenção</span></div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {materials.map(({ title, description, value, singular, unit, href, icon: Icon }, index) => <Link key={href} href={href} prefetch={false} className={`group flex min-w-0 flex-col rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${index === 0 ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--border)] bg-[var(--bg-card)]"}`}><div className="flex items-center justify-between gap-3"><Icon size={22} aria-hidden="true" className="text-[var(--accent)]" /><ArrowUpRight size={17} aria-hidden="true" className="text-[var(--text-muted)] transition group-hover:text-[var(--accent)]" /></div><h3 className="mt-4 text-base font-black text-[var(--text-primary)]">{title}</h3><p className="mt-1.5 text-xs leading-5 text-[var(--text-secondary)]">{description}</p><p className="mt-auto pt-4 text-xs text-[var(--text-secondary)]"><strong className="mr-1 text-lg font-black tabular-nums text-[var(--text-primary)]">{count(value)}</strong> {value === 1 ? singular : unit}</p></Link>)}
        </div>
      </section>
    </>
  );
}
