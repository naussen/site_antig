import Link from "next/link";
import { ArrowUpRight, CalendarCheck } from "lucide-react";

export function WeeklyExamHighlight() {
  return (
    <Link href="/dashboard/questoes/prova-semanal" prefetch={false}
      className="group my-5 flex min-w-0 items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] p-4 text-[var(--text-primary)] hover:border-[var(--accent)] sm:gap-5 sm:p-5">
      <CalendarCheck size={26} className="shrink-0 text-[var(--accent)]" aria-hidden />
      <span className="min-w-0 flex-1">
        <strong className="block text-lg tracking-tight group-hover:underline">Resolver 1 prova por semana</strong>
        <span className="mt-1 block text-sm leading-6 text-[var(--text-secondary)]">
          Veja seu diagnóstico e monte um plano de estudos com prioridade para erros e questões marcadas com REVISAR!
        </span>
      </span>
      <ArrowUpRight className="shrink-0 text-[var(--accent)]" aria-hidden />
    </Link>
  );
}
