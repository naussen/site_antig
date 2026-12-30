/** @typedef {import("@/types/database").QuestionListItem} Question */
/** @typedef {import("@/types/database").QuestionListResult} ReviewPage */

export const REVIEW_PAGE_SIZE = 20;

/** @param {Question[]} questions */
export function groupReviewQuestions(questions) {
  /** @type {Map<string, { slug: string, name: string, questions: Question[] }>} */
  const groups = new Map();
  for (const question of questions) {
    const discipline = question.disciplines.find((item) => item.is_primary) ?? question.disciplines[0];
    const slug = discipline?.slug ?? "sem-disciplina";
    let group = groups.get(slug);
    if (!group) {
      group = { slug, name: discipline?.name ?? "Sem disciplina", questions: [] };
      groups.set(slug, group);
    }
    if (!group.questions.some(({ id }) => id === question.id)) group.questions.push(question);
  }
  return [...groups.values()].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

/** @param {import("@supabase/supabase-js").SupabaseClient} client
 * @param {string | null} cursor
 * @returns {Promise<ReviewPage>}
 */
export async function loadReviewPage(client, cursor = null) {
  const { data, error } = await client.rpc("list_questions_filtered_v2", {
    p_limit: REVIEW_PAGE_SIZE,
    p_after_id: cursor,
    p_review_filter: "marked",
    p_include_hidden: true,
  });
  if (error || !data || !Array.isArray(data.items) || (cursor && data.next_cursor === cursor)) {
    throw new Error("Não foi possível carregar as questões para revisão. Tente novamente.");
  }
  return data;
}

/** @param {import("@supabase/supabase-js").SupabaseClient} client
 * @param {string} questionId
 */
export async function removeReviewMark(client, questionId) {
  const { data, error } = await client.rpc("set_question_preference", {
    p_question_id: questionId,
    p_marked_for_review: false,
    p_hidden: null,
    p_hidden_reason: null,
  });
  if (error || data?.marked_for_review !== false) {
    throw new Error("Não foi possível desmarcar a questão. Tente novamente.");
  }
}
