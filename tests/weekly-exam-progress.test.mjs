import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { buildWeeklyDiagnosis, emptyWeeklyExamProgress, getWeeklyExamWeek, parseWeeklyExamProgress,
  weeklyExamStorageKey, weeklyExamSummary, weeklyPracticeUrl } from "../src/app/dashboard/questoes/prova-semanal/progress.mjs";

const week = "2026-12-28";
const exam = { id: "exam-a", title: "Prova A", identifiers: ["a:1", "a:2", "a:3", "a:4"] };
const observation = (correct, marked, subject = "Assunto") => ({ correct, marked, subject, topicId: "topico-1", disciplineSlug: "direito" });

test("semana segue segunda-feira em Brasília, inclusive virada UTC e virada do ano", () => {
  assert.equal(getWeeklyExamWeek(new Date("2026-12-28T02:59:59Z")), "2026-12-21");
  assert.equal(getWeeklyExamWeek(new Date("2026-12-28T03:00:00Z")), "2026-12-28");
  assert.equal(getWeeklyExamWeek(new Date("2027-01-01T12:00:00Z")), "2026-12-28");
});

test("retomadas isolam duas contas, semanas e cadernos", () => {
  const keys = new Set([
    weeklyExamStorageKey("user-a", week, "exam-a"), weeklyExamStorageKey("user-b", week, "exam-a"),
    weeklyExamStorageKey("user-a", "2026-12-21", "exam-a"), weeklyExamStorageKey("user-a", week, "exam-b"),
    weeklyExamStorageKey("user-a", week),
  ]);
  assert.equal(keys.size, 5);
});

test("progresso inválido, prova desconhecida e semana passada não são recuperados", () => {
  for (const raw of [null, "{", "[]", '"texto"', "x".repeat(1_000_001), JSON.stringify({ version: 2, weekStart: week, examId: exam.id }), JSON.stringify({ version: 1, weekStart: week, examId: "outra" }), JSON.stringify({ version: 1, weekStart: "2026-12-21", examId: exam.id })]) {
    assert.equal(parseWeeklyExamProgress(raw, week, [exam]), null);
  }
});

test("validação restringe IDs à prova, limita cursor e remove tipos inválidos", () => {
  const parsed = parseWeeklyExamProgress(JSON.stringify({ ...emptyWeeklyExamProgress(week, exam.id), cursor: 100,
    answers: { "a:1": observation(false, true), "a:2": { correct: "true" }, "fora": observation(true, true) },
    marks: { "a:1": true, "a:2": "sim", "fora": true }, unavailable: ["a:3", "a:3", "fora", null], completedPlan: ["id", "id", 1] }), week, [exam]);
  assert.equal(parsed.cursor, 3);
  assert.deepEqual(Object.keys(parsed.answers), ["a:1"]);
  assert.deepEqual(parsed.marks, { "a:1": true });
  assert.deepEqual(parsed.unavailable, ["a:3"]);
  assert.deepEqual(parsed.completedPlan, ["id"]);
});

test("progresso distingue resposta, marcação sem resposta e item indisponível", () => {
  const progress = emptyWeeklyExamProgress(week, exam.id);
  progress.answers = { "a:1": observation(true, false), "a:2": observation(false, true), "a:3": observation(null, true) };
  progress.unavailable = ["a:4"];
  assert.deepEqual(weeklyExamSummary(progress, exam), { answered: 2, correct: 1, total: 4, unavailable: 1, complete: false, accuracy: 50 });
  progress.answers["a:3"].correct = false;
  assert.equal(weeklyExamSummary(progress, exam).complete, true);
});

test("erros e REVISAR! recebem maior foco e tempo, mesmo no diagnóstico parcial", () => {
  const progress = emptyWeeklyExamProgress(week, exam.id);
  progress.answers = { "a:1": observation(true, false, "Acertado"), "a:2": observation(false, false, "Errado"), "a:3": observation(false, true, "Errado e marcado"), "a:4": observation(null, true, "Só marcado") };
  const plan = buildWeeklyDiagnosis(progress);
  assert.deepEqual(plan.map((item) => item.subject), ["Errado e marcado", "Errado", "Só marcado", "Acertado"]);
  assert.deepEqual(plan.map((item) => item.weight), [5, 3, 2, 1]);
  assert.ok(plan[0].minutes > plan[1].minutes && plan[1].minutes > plan[3].minutes);
  assert.equal(plan[2].answered, 0);
  assert.equal(plan[2].marked, 1);
  progress.marks["a:3"] = false;
  assert.equal(buildWeeklyDiagnosis(progress).find((item) => item.subject === "Errado e marcado").weight, 3);
});

test("itens desconsiderados ficam fora do diagnóstico sem apagar histórico", () => {
  const progress = emptyWeeklyExamProgress(week, exam.id);
  progress.answers["a:1"] = observation(false, true);
  progress.unavailable.push("a:1");
  assert.deepEqual(buildWeeklyDiagnosis(progress), []);
  assert.equal(weeklyExamSummary(progress, exam).answered, 0);
  assert.equal(progress.answers["a:1"].correct, false);
});

test("ações do plano usam rotas internas e codificam assunto não confiável", () => {
  const [topic] = buildWeeklyDiagnosis({ ...emptyWeeklyExamProgress(week, exam.id), answers: { "a:1": observation(false, true) } });
  assert.equal(weeklyPracticeUrl(topic), "/dashboard/questoes?disciplina=direito&topico=topico-1");
  const url = new URL(weeklyPracticeUrl({ ...topic, topicId: null, subject: "<script>&revisao=errors" }), "https://local.test");
  assert.equal(url.pathname, "/dashboard/questoes");
  assert.equal(url.searchParams.get("busca"), "<script>&revisao=errors");
  assert.equal(url.searchParams.has("revisao"), false);
});

test("rota exige acesso e cliente usa identificador completo e RPCs protegidas", async () => {
  const page = await readFile(new URL("../src/app/dashboard/questoes/prova-semanal/page.tsx", import.meta.url), "utf8");
  const client = await readFile(new URL("../src/app/dashboard/questoes/prova-semanal/weekly-exam-client.tsx", import.meta.url), "utf8");
  assert.match(page, /await requireContentAccess\(\)/);
  assert.match(page, /getWeeklyExams\(\)/);
  assert.match(client, /p_question_identifier: identifier, p_limit: 1/);
  assert.match(client, /user\?\.id !== userId/);
  assert.match(client, /onReviewChange=/);
  assert.match(client, /onAnswered=/);
  assert.match(client, /try \{[\s\S]*window\.localStorage\.setItem[\s\S]*catch/);
  assert.doesNotMatch(client, /dangerouslySetInnerHTML|innerHTML|\.from\("question_answer_keys"\)/);
});
