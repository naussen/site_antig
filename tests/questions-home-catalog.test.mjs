import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { examQuestionLabel, groupExamQuestions, projectExamPage } from "../src/app/dashboard/questoes/exams-catalog.mjs";

const question = (id, patch = {}) => ({ id, external_id: `proconcursos:v2:tribunal:${id}`, institution: "Tribunal", position_name: "Analista", exam_board: "FCC", exam_year: 2025, ...patch });

test("catálogo mantém só metadados e paginação, sem texto ou alternativas", () => {
  const page = projectExamPage({ items: [{ ...question("1"), statement_markdown: "conteúdo", options: ["A"] }], next_cursor: "cursor", total_count: 100 });
  assert.deepEqual(page, { items: [question("1")], next_cursor: "cursor", total_count: 100 });
});

test("provas agrupam metadados reais, preservam cargos e anos distintos e eliminam duplicatas", () => {
  const groups = groupExamQuestions([question("1"), question("1"), question("2"), question("3", { position_name: "Técnico" }), question("4", { exam_year: 2024 }), question("5", { institution: null })]);
  assert.equal(groups.length, 3);
  assert.deepEqual(groups.find((g) => g.position === "Analista" && g.year === 2025).questions.map((q) => q.id), ["1", "2"]);
  assert.equal(groups.at(-1).year, 2024);
});

test("catálogo nunca infere um caderno só por cargo nem abre busca textual", async () => {
  assert.equal(groupExamQuestions([question("1", { external_id: "avulsa" })]).length, 0);
  const browser = await readFile(new URL("../src/app/dashboard/questoes/exams-browser.tsx", import.meta.url), "utf8");
  assert.match(browser, /"\/dashboard\/questoes\/provas\/" \+ exam.id/);
  assert.doesNotMatch(browser, /p_search|examPracticeUrl|questoes\?id=/);
});

test("rótulo aproveita número original apenas no formato de identificação reconhecido", () => {
  assert.equal(examQuestionLabel("proconcursos:v2:prova:0042", 1), "Questão 42");
  assert.equal(examQuestionLabel("outro-id", 2), "Abrir questão 2");
});

test("cadernos distintos preservam números repetidos e ordenam questões pelo número original", () => {
  const firstBatch = [question("a", { external_id: "proconcursos:v2:prova-a:12" }), question("b", { external_id: "proconcursos:v2:prova-b:2" })];
  const [first, second] = groupExamQuestions([...firstBatch,
    question("c", { external_id: "proconcursos:v2:prova-a:2" }),
    question("d", { external_id: "proconcursos:v2:prova-b:1" }),
  ]);
  assert.equal(first.notebook, 1);
  assert.equal(second.notebook, 2);
  assert.deepEqual(first.questions.map(({ id }) => id), ["c", "a"]);
  assert.deepEqual(second.questions.map(({ id }) => id), ["d", "b"]);
  assert.equal(groupExamQuestions(firstBatch)[0].key, first.key);
  assert.equal(groupExamQuestions([firstBatch[0]])[0].notebook, null);
});

test("entrada abre filtros no celular, respeita preferência e links profundos, sem carregar questão automática", async () => {
  const page = await readFile(new URL("../src/app/dashboard/questoes/page.tsx", import.meta.url), "utf8");
  const client = await readFile(new URL("../src/app/dashboard/questoes/questions-client.tsx", import.meta.url), "utf8");
  assert.match(page, /hasDeepLink \? "questoes"/u);
  assert.match(page, /parseQuestionsHome\(user\.user_metadata\?\.pro_questions_home\)/u);
  assert.match(page, /initialView !== "questoes" \? Promise\.resolve/u);
  assert.match(client, /useState\(initialView === "filtros"\)/u);
  assert.match(client, /useState\(initialView === "questoes"\)/u);
  assert.match(client, /new URLSearchParams\(\{ resolver: "1" \}\)/u);
  assert.match(client, /setHasStarted\(snapshot\.hasStarted\)/u);
});

test("lotes complementares preservam o mesmo caderno, cargo e ordem original", () => {
  const rows = ["v3c", "v3b", "v3"].map((v,i) => question(String(i), {
    external_id: "proconcursos:" + v + ":8b05ebd872f2:00" + (3-i),
  }));
  const groups = groupExamQuestions([...rows, question("4", {external_id:"proconcursos:v3:outra:001"})]);
  assert.equal(groups.length, 2);
  const same = groups.find(group => group.questions.length === 3);
  assert.deepEqual(same.questions.map(q => q.id), ["2","1","0"]);
  assert.equal(examQuestionLabel(rows[0].external_id, 1), "Questão 3");
});

test("caderno identificado sem nome de cargo fica separado e não ganha cargo presumido", () => {
  const groups = groupExamQuestions([
    question("1", { external_id: "proconcursos:expansaonova:codigo:001", position_name: null }),
    question("2", { external_id: "proconcursos:expansaonova:codigo:002" }),
  ]);
  assert.equal(groups.length, 2);
  assert.ok(groups.some(g => g.position === "Cargo não informado"));
});
