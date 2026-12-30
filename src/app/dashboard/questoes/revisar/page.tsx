import type { Metadata } from "next";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import { DashboardPageHero } from "@/components/dashboard/dashboard-page-hero";
import { requireContentAccess } from "@/lib/content-access";
import type { QuestionListResult } from "@/types/database";
import { loadReviewPage } from "./review-data.mjs";
import { ReviewQuestionsClient } from "./review-questions-client";

export const metadata: Metadata = {
  title: "Questões para revisar",
  robots: { index: false, follow: false },
};

export default async function ReviewQuestionsPage() {
  const { supabase } = await requireContentAccess();
  let initialResult: QuestionListResult | null = null;
  let initialError: string | null = null;
  try {
    initialResult = await loadReviewPage(supabase);
  } catch {
    initialError = "Não foi possível carregar suas questões para revisão. Tente novamente.";
  }

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] px-4 py-6 sm:px-6 md:px-10 md:py-10">
      <div className="mx-auto max-w-5xl">
        <nav aria-label="Navegação da revisão" className="mb-6 flex flex-wrap gap-4 text-sm font-semibold text-[var(--text-secondary)]">
          <Link href="/dashboard" className="min-h-11 content-center rounded-lg px-2 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">Área do aluno</Link>
          <Link href="/dashboard/questoes" className="min-h-11 content-center rounded-lg px-2 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">PRO Questões</Link>
        </nav>
        <DashboardPageHero icon={Bookmark} eyebrow="Área do aluno" title="Questões para revisar" description="Suas questões marcadas com REVISAR!, organizadas pela disciplina principal. Resolva novamente ou retire a marcação quando terminar a revisão." />
        <ReviewQuestionsClient initialResult={initialResult} initialError={initialError} />
      </div>
    </main>
  );
}
