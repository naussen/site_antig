/** @typedef {{ id: string, external_id: string, exam_board: string | null, institution: string | null, position_name: string | null, exam_year: number | null }} ExamQuestion */
/** @typedef {import("../../../types/database").QuestionExamOccurrenceMetadata} ExamOccurrence */
/** @typedef {{ items: ExamQuestion[], next_cursor: string | null, total_count: number, occurrences?: ExamOccurrence[] }} ExamCatalogPage */
/** @typedef {{ id: string, external_id?: string, number?: number }} IndexQuestion */
/** @typedef {{ indexId: string, notebook: number | string | null, institution: string, position: string, board: string, year: number | null, questions: IndexQuestion[] }} ExamIndex */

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

/** Os lotes v3, v3b e v3c podem complementar o mesmo id_prova.
 * @param {string} externalId
 */
function examIdentity(externalId) {
  const match = /^(proconcursos:[a-z0-9_-]+|pdf):([^:]+):(\d+)$/u.exec(externalId);
  if (!match) return null;
  const source = match[1] === "pdf" ? "pdf" : "proconcursos";
  return { sourceId: source + ":" + match[2], number: Number(match[3]) };
}

/** @param {ExamQuestion[]} questions */
export function groupExamQuestions(questions) {
  /** @type {Map<string, { key: string, baseKey: string, notebook: number | null, institution: string, position: string, board: string, year: number | null, questions: ExamQuestion[] }>} */
  const groups = new Map();
  for (const question of questions) {
    if (!question.institution) continue;
    const baseKey = JSON.stringify([question.exam_board, question.institution, question.position_name, question.exam_year]);
    const sourceId = examIdentity(question.external_id)?.sourceId;
    // Sem identificador de caderno, não inferimos vínculos por órgão e cargo.
    if (!sourceId) continue;
    const key = JSON.stringify([baseKey, sourceId]);
    let group = groups.get(key);
    if (!group) {
      group = { key, baseKey, notebook: null, institution: question.institution, position: question.position_name || "Cargo não informado",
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
    siblings.sort((a, b) => a.key.localeCompare(b.key));
    if (siblings.length > 1) siblings.forEach((group, index) => { group.notebook = index + 1; });
  }
  return [...groups.values()].sort((a, b) => compareExams(a, b) || (a.notebook ?? 0) - (b.notebook ?? 0));
}

/** @param {Omit<ExamIndex, "indexId">} a @param {Omit<ExamIndex, "indexId">} b */
function compareExams(a, b) {
  return (b.year ?? 0) - (a.year ?? 0)
    || a.institution.localeCompare(b.institution, "pt-BR")
    || a.position.localeCompare(b.position, "pt-BR")
    || a.board.localeCompare(b.board, "pt-BR");
}

/** @param {string} externalId */
function originalQuestionNumber(externalId) {
  return examIdentity(externalId)?.number ?? Number.MAX_SAFE_INTEGER;
}

/** @param {string} externalId @param {number} fallback */
export function examQuestionLabel(externalId, fallback) {
  const number = examIdentity(externalId)?.number;
  return number ? `Questão ${Number(number)}` : `Abrir questão ${fallback}`;
}

/** @param {ExamCatalogPage} catalog @returns {ExamIndex[]} */
export function examIndexes(catalog) {
  const legacy = groupExamQuestions(catalog.items).map(group => ({
    ...group, indexId: group.questions[0].id,
  }));
  /** @type {Map<string, ExamIndex>} */
  const notebooks = new Map();
  for (const row of catalog.occurrences ?? []) {
    let notebook = notebooks.get(row.notebook_id);
    if (!notebook) {
      notebook = {
        indexId: "caderno-" + row.notebook_id,
        institution: row.institution,
        position: row.position_name ?? "Cargo não informado",
        board: row.exam_board ?? "Banca não informada",
        year: row.exam_year,
        notebook: row.notebook_label,
        questions: [],
      };
      notebooks.set(row.notebook_id, notebook);
    }
    notebook.questions.push({ id: row.question_id, number: row.question_number });
  }
  for (const notebook of notebooks.values()) {
    notebook.questions.sort((a, b) => (a.number ?? 0) - (b.number ?? 0));
  }
  return [...legacy, ...notebooks.values()].sort((a, b) => compareExams(a, b)
    || String(a.notebook ?? "").localeCompare(String(b.notebook ?? ""), "pt-BR", { numeric: true })
    || a.indexId.localeCompare(b.indexId));
}