import "server-only";
import type { createClient } from "@/lib/supabase/server";
import type { QuestionStatsResult } from "@/types/database";

type Client = Awaited<ReturnType<typeof createClient>>;

export async function loadStudentStats(supabase: Client, userId: string) {
  const count = (table: string) => supabase.from(table)
    .select("user_id", { count: "exact", head: true }).eq("user_id", userId);
  const [read, reviewed, notes, highlights, marked, questions] = await Promise.all([
    count("user_progress").eq("completed", true),
    count("study_routine_session_activities").eq("activity_type", "flashcard").eq("status", "completed"),
    count("user_notes").neq("content", ""),
    count("user_text_highlights"),
    // A função aplica a identidade da sessão e as regras de publicação das questões.
    supabase.rpc("list_questions_filtered_v2", {
      p_review_filter: "marked", p_limit: 1, p_include_hidden: true,
    }),
    supabase.rpc("get_question_stats"),
  ]);
  return {
    read: read.error ? null : read.count,
    reviewed: reviewed.error ? null : reviewed.count,
    notes: notes.error ? null : notes.count,
    highlights: highlights.error ? null : highlights.count,
    marked: !marked.error && typeof marked.data?.total_count === "number" ? marked.data.total_count as number : null,
    questions: questions.error ? null : questions.data as QuestionStatsResult | null,
  };
}
