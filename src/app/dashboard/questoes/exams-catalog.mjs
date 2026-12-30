/** @typedef {{ id: string, external_id: string, exam_board: string | null, institution: string | null, position_name: string | null, exam_year: number | null }} ExamQuestion */
/** @typedef {{ items: ExamQuestion[], next_cursor: string | null, total_count: number }} ExamCatalogPage */

/** Retém apenas metadados; enunciados e alternativas não fazem parte do catálogo.
 * @param {ExamCatalogPage} page
 * @returns {ExamCatalogPage}
 */
export function projectExamPage(page) {
  return {
    ...page,
    items: page.items.map(({ id, external_id, exam_board, institution, position_name, exam_year }) =>
      ({ id, external_id, exam_board, institution, position_name, exam_year })),
  };
}

/** @param {ExamQuestion[]} questions */
export function groupExamQuestions(questions) {
  /** @type {Map<string, { key: string, baseKey: string, notebook: number | null, institution: string, position: string, board: string, year: number | null, questions: ExamQuestion[] }>} */
  const groups = new Map();
  for (const question of questions) {
    // Sem órgão ou cargo, não há metadados suficientes para identificar uma prova.
    if (!question.institution || !question.position_name) continue;
    const baseKey = JSON.stringify([question.exam_board, question.institution, question.position_name, question.exam_year]);
    const sourceId = /^proconcursos:v2:([^:]+):\d+$/u.exec(question.external_id)?.[1] ?? null;
    const key = JSON.stringify([baseKey, sourceId]);
    let group = groups.get(key);
    if (!group) {
      group = { key, baseKey, notebook: null, institution: question.institution, position: question.position_name,
        board: question.exam_board ?? "Banca não informada", year: question.exam_year, questions: [] };
      groups.set(key, group);
    }
    if (!group.questions.some(({ id }) => id === question.id)) group.questions.push(question);
  }
  /** @type {Map<string, Array<NonNullable<ReturnType<typeof groups.get>>>>} */
  const notebooks = new Map();
  for (const group of groups.values()) {
    const siblings = notebooks.get(group.baseKey) ?? [];
    siblings.push(group);
    notebooks.set(group.baseKey, siblings);
    group.questions.sort((a, b) => originalQuestionNumber(a.external_id) - originalQuestionNumber(b.external_id));
  }
  for (const siblings of notebooks.values()) {
    if (siblings.length > 1) siblings.forEach((group, index) => { group.notebook = index + 1; });
  }
  return [...groups.values()].sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || a.institution.localeCompare(b.institution, "pt-BR"));
}

/** @param {string} externalId */
function originalQuestionNumber(externalId) {
  const value = /^proconcursos:v2:[^:]+:(\d+)$/u.exec(externalId)?.[1];
  return value ? Number(value) : Number.MAX_SAFE_INTEGER;
}

/** @param {string} externalId @param {number} fallback */
export function examQuestionLabel(externalId, fallback) {
  const number = /^proconcursos:v2:[^:]+:(\d+)$/u.exec(externalId)?.[1];
  return number ? `Questão ${Number(number)}` : `Abrir questão ${fallback}`;
}

/** Atalho por filtros: é busca textual, não identificação exata da prova.
 * @param {ReturnType<typeof groupExamQuestions>[number]} exam
 */
export function examPracticeUrl(exam) {
  const search = [exam.institution, exam.position].map((part) => `"${part.replaceAll('"', ' ')}"`).join(" ");
  // O contrato da RPC limita busca a 200 caracteres; nunca corta um termo no meio.
  if (search.length > 200) return null;
  const params = new URLSearchParams({ busca: search });
  if (exam.board !== "Banca não informada") params.set("banca", exam.board);
  if (exam.year) params.set("ano", String(exam.year));
  return `/dashboard/questoes?${params}`;
}
