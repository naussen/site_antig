import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import type { requireContentAccess } from "@/lib/content-access";
import { groupExamQuestions, projectExamPage } from "./exams-catalog.mjs";
import type { ExamCatalogPage, ExamQuestion } from "./exams-catalog.mjs";

type Access = Awaited<ReturnType<typeof requireContentAccess>>;
const LIMIT = 500;

// O banco restringe a leitura direta a service_role. Apenas metadados publicados
// são consultados, após validar a sessão e o acesso na página. Sem cache pessoal.
async function publishedMetadata(db: ReturnType<typeof createAdminClient>) {
  const items: ExamQuestion[] = [];
  for (;;) {
    const query = db.from("questions")
      .select("id,external_id,exam_board,institution,position_name,exam_year")
      .eq("status", "published").order("id").limit(LIMIT);
    const cursor = items.at(-1)?.id;
    const { data, error } = await (cursor ? query.gt("id", cursor) : query);
    if (error || !data) throw new Error("Catálogo indisponível");
    if (!data.length) break;
    if (data.at(-1)?.id === cursor) throw new Error("Página repetida");
    items.push(...data);
  }
  return items;
}

async function hiddenIds(db: ReturnType<typeof createAdminClient>, userId: string) {
  const hidden = new Set<string>();
  let cursor: string | undefined;
  for (;;) {
    const query = db.from("user_question_preferences").select("question_id")
      .eq("user_id", userId).not("hidden_at", "is", null).order("question_id").limit(LIMIT);
    const { data, error } = await (cursor ? query.gt("question_id", cursor) : query);
    if (error || !data) throw new Error("Preferências indisponíveis");
    if (!data.length) break;
    if (data.at(-1)?.question_id === cursor) throw new Error("Página repetida");
    for (const row of data) hidden.add(row.question_id);
    cursor = data.at(-1)?.question_id;
  }
  return hidden;
}

export async function loadExamCatalog({ user, supabase }: Access): Promise<ExamCatalogPage> {
  let db;
  try {
    db = createAdminClient();
  } catch {
    // Ambientes sem cliente administrativo continuam usando a RPC autenticada.
    const items: ExamQuestion[] = [];
    const cursors = new Set<string>();
    let cursor: string | null = null;
    do {
      const response = await supabase.rpc("list_questions_filtered_v2", {
        p_limit: 20, p_after_id: cursor, p_include_hidden: false,
      });
      if (response.error || !response.data) throw new Error("Catálogo indisponível");
      const page = projectExamPage(response.data as ExamCatalogPage);
      items.push(...page.items);
      cursor = page.next_cursor;
      if (cursor && cursors.has(cursor)) throw new Error("Página repetida");
      if (cursor) cursors.add(cursor);
    } while (cursor);
    return { items, total_count: items.length, next_cursor: null };
  }
  const [published, hidden] = await Promise.all([publishedMetadata(db), hiddenIds(db, user.id)]);
  const items = published.filter(item => !hidden.has(item.id));
  return { items, total_count: items.length, next_cursor: null };
}

export async function examSummaries(access: Access) {
  const catalog = await loadExamCatalog(access);
  return groupExamQuestions(catalog.items).map(({ institution, position, board, year, notebook, questions }) => ({
    institution, position, board, year, notebook, id: questions[0].id, count: questions.length,
  }));
}

export type ExamSummary = Awaited<ReturnType<typeof examSummaries>>[number];
