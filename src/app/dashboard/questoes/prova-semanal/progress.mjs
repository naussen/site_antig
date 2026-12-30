/** @typedef {{id:string,title:string,identifiers:string[]}} WeeklyExam */
/** @typedef {{correct:boolean|null,marked:boolean,subject:string,topicId:string|null,disciplineSlug:string|null}} WeeklyObservation */
/** @typedef {{version:1,weekStart:string,examId:string,cursor:number,answers:Record<string,WeeklyObservation>,marks:Record<string,boolean>,unavailable:string[],completedPlan:string[]}} WeeklyExamProgress */

export const WEEKLY_EXAM_EVENT = "pro:weekly-exam-updated";

/** Segunda-feira da semana civil em Brasília. @param {Date} [date] */
export function getWeeklyExamWeek(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const part = (/** @type {string} */ name) => Number(parts.find((item) => item.type === name)?.value);
  const monday = new Date(Date.UTC(part("year"), part("month") - 1, part("day")));
  monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
  return monday.toISOString().slice(0, 10);
}

/** @param {string} userId @param {string} weekStart @param {string} [examId] */
export function weeklyExamStorageKey(userId, weekStart, examId) {
  return `pro:weekly-exam:v1:${userId}:${weekStart}${examId ? `:${examId}` : ""}`;
}

/** @param {string} weekStart @param {string} examId @returns {WeeklyExamProgress} */
export function emptyWeeklyExamProgress(weekStart, examId) {
  return { version: 1, weekStart, examId, cursor: 0, answers: {}, marks: {}, unavailable: [], completedPlan: [] };
}

/** @param {unknown} value */
function record(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : null;
}

/** @param {unknown} value @param {number} limit */
function text(value, limit) {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

/** Dados locais não autorizam ações nem substituem o resultado confirmado pela RPC.
 * @param {unknown} raw @param {string} weekStart @param {WeeklyExam[]} exams
 * @returns {WeeklyExamProgress|null}
 */
export function parseWeeklyExamProgress(raw, weekStart, exams) {
  if (typeof raw !== "string" || raw.length > 1_000_000) return null;
  try {
    const value = record(JSON.parse(raw));
    if (!value || value.version !== 1 || value.weekStart !== weekStart) return null;
    const exam = exams.find(({ id }) => id === value.examId);
    if (!exam) return null;
    const progress = emptyWeeklyExamProgress(weekStart, exam.id);
    progress.cursor = typeof value.cursor === "number" && Number.isInteger(value.cursor)
      ? Math.max(0, Math.min(value.cursor, Math.max(0, exam.identifiers.length - 1))) : 0;
    const entries = record(value.answers);
    const marks = record(value.marks);
    for (const identifier of exam.identifiers) {
      const answer = record(entries?.[identifier]);
      if (answer && (answer.correct === null || typeof answer.correct === "boolean")) {
        progress.answers[identifier] = { correct: answer.correct, marked: answer.marked === true,
          subject: text(answer.subject, 200) || "Assunto não informado", topicId: text(answer.topicId, 200) || null,
          disciplineSlug: text(answer.disciplineSlug, 120) || null };
      }
      if (typeof marks?.[identifier] === "boolean") progress.marks[identifier] = marks[identifier];
    }
    if (Array.isArray(value.unavailable)) progress.unavailable = [...new Set(value.unavailable.filter((id) => typeof id === "string" && exam.identifiers.includes(id)))];
    if (Array.isArray(value.completedPlan)) progress.completedPlan = [...new Set(value.completedPlan.filter((id) => typeof id === "string" && id.length <= 500))].slice(0, exam.identifiers.length);
    return progress;
  } catch {
    return null;
  }
}

/** @param {WeeklyExamProgress} progress @param {WeeklyExam} exam */
export function weeklyExamSummary(progress, exam) {
  const answers = exam.identifiers.filter((id) => !progress.unavailable.includes(id)).map((id) => progress.answers[id]).filter((item) => item && typeof item.correct === "boolean");
  const correct = answers.filter((item) => item.correct).length;
  const unavailable = exam.identifiers.filter((id) => progress.unavailable.includes(id)).length;
  return { answered: answers.length, correct, total: exam.identifiers.length, unavailable,
    complete: answers.length + unavailable === exam.identifiers.length && exam.identifiers.length > 0,
    accuracy: answers.length ? Math.round(100 * correct / answers.length) : 0 };
}

/** @param {WeeklyExamProgress} progress */
export function buildWeeklyDiagnosis(progress) {
  /** @type {Map<string,{id:string,subject:string,topicId:string|null,disciplineSlug:string|null,answered:number,correct:number,errors:number,marked:number,weight:number,share:number,minutes:number}>} */
  const groups = new Map();
  for (const [identifier, observation] of Object.entries(progress.answers)) {
    if (progress.unavailable.includes(identifier)) continue;
    const marked = progress.marks[identifier] ?? observation.marked;
    if (observation.correct === null && !marked) continue;
    const id = JSON.stringify([observation.disciplineSlug, observation.topicId, observation.subject]);
    const group = groups.get(id) ?? { id, subject: observation.subject, topicId: observation.topicId,
      disciplineSlug: observation.disciplineSlug, answered: 0, correct: 0, errors: 0, marked: 0, weight: 0, share: 0, minutes: 0 };
    if (typeof observation.correct === "boolean") {
      group.answered++;
      if (observation.correct) group.correct++;
      else group.errors++;
    }
    if (marked) group.marked++;
    // Errar vale 3; sinalizar insegurança vale 2 adicionais; acerto vale 1.
    group.weight += (observation.correct === false ? 3 : observation.correct === true ? 1 : 0) + (marked ? 2 : 0);
    groups.set(id, group);
  }
  const result = [...groups.values()].sort((a, b) => b.weight - a.weight || b.errors - a.errors || a.subject.localeCompare(b.subject, "pt-BR"));
  const totalWeight = result.reduce((total, item) => total + item.weight, 0);
  return result.map((item) => ({ ...item, share: Math.round(100 * item.weight / totalWeight), minutes: Math.max(1, Math.round(180 * item.weight / totalWeight)) }));
}

/** @param {ReturnType<typeof buildWeeklyDiagnosis>[number]} topic */
export function weeklyPracticeUrl(topic) {
  const params = new URLSearchParams();
  if (topic.disciplineSlug) params.set("disciplina", topic.disciplineSlug);
  if (topic.topicId) params.set("topico", topic.topicId);
  else params.set("busca", topic.subject.slice(0, 200));
  return `/dashboard/questoes?${params}`;
}
