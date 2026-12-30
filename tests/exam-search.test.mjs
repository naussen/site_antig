import assert from "node:assert/strict";
import test from "node:test";
import { examIndexes, groupExamQuestions } from "../src/app/dashboard/questoes/exams-catalog.mjs";
import { searchExams } from "../src/app/dashboard/questoes/exam-search.mjs";

function exam(position, institution = "Órgão estadual", board = "Cebraspe", year = 2025) {
  return groupExamQuestions([1, 2].map((number) => ({
    id: `${position}-${number}`, external_id: `proconcursos:v2:prova:${number}`,
    position_name: position, institution, exam_board: board, exam_year: year,
  })))[0];
}

test("busca cumulativa cruza órgão, cargo, banca e ano sem alterar a prova", () => {
  const match = exam("Auditor-Fiscal", "Receita Federal", "FGV", 2024);
  const exams = [match, exam("Auditor-Fiscal", "Receita Federal", "FGV", 2023),
    exam("Auditor-Fiscal", "Receita Estadual", "FGV", 2024)];
  const result = searchExams(exams, "federal auditor fiscal FGV 2024");
  assert.deepEqual(result, [match]);
  assert.equal(result[0], match);
  assert.equal(result[0].questions.length, 2);
});

test("normaliza acentos, espaços, hífens e separadores usuais", () => {
  const match = exam("Técnico–Judiciário", "TJ-SP");
  for (const query of ["  TÉCNICO   JUDICIÁRIO  ", "tecnico-judiciario", "tecnico judiciario TJ/SP", "técnico—judiciário"]) {
    assert.deepEqual(searchExams([match], query), [match], query);
  }
});

test("os seis atalhos literais encontram a carreira no cargo", () => {
  const careers = ["auditor fiscal", "técnico judiciário", "analista judiciário", "juiz de direito", "delegado de polícia", "agente de polícia"];
  const exams = careers.map((career) => exam(career));
  careers.forEach((career, index) => assert.deepEqual(searchExams(exams, career), [exams[index]], career));
});

test("aceita flexões e variações usuais seguras de carreira", () => {
  for (const [query, position] of [
    ["auditor fiscal", "Auditora-Fiscal da Receita"],
    ["auditoras fiscais", "Auditor Fiscal"],
    ["técnico judiciário", "Técnica Judicial - Área Administrativa"],
    ["analista judicial", "Analista Judiciário - Área Judiciária"],
    ["juiz de direito", "Juíza de Direito Substituta"],
    ["delegados de polícia", "Delegada de Polícia Civil"],
    ["agente de polícia", "Agente Policial Federal"],
  ]) {
    const match = exam(position);
    assert.deepEqual(searchExams([match], query), [match], `${query}: ${position}`);
  }
});

test("auditor é palavra inteira e nunca auditoria", () => {
  const auditor = exam("Auditor de Controle Externo");
  assert.deepEqual(searchExams([auditor, exam("Analista de Auditoria"), exam("Assistente", "Auditoria Geral")], "auditor"), [auditor]);
});

test("auditor fiscal exclui outras carreiras e coincidências no órgão", () => {
  const correct = exam("Auditor Fiscal Tributário");
  const falseMatches = [exam("Auditor de Controle Externo", "Conselho Fiscal"),
    exam("Analista de Auditoria Fiscal"), exam("Fiscal", "Conselho do Auditor"),
    exam("Auditor de Controle Fiscal"), exam("Fiscal de Auditoria")];
  assert.deepEqual(searchExams([correct, ...falseMatches], "auditor fiscal"), [correct]);
  assert.deepEqual(searchExams([correct, ...falseMatches], "fiscal auditor"), [correct]);
});

test("carreiras compostas não usam palavras soltas do órgão", () => {
  for (const [query, position, institution] of [
    ["técnico judiciário", "Técnico Administrativo", "Poder Judiciário"],
    ["analista judiciário", "Analista Administrativo", "Poder Judiciário"],
    ["juiz de direito", "Assistente de Juiz", "Faculdade de Direito"],
    ["delegado de polícia", "Delegado Administrativo", "Polícia Civil"],
    ["agente de polícia", "Agente Administrativo", "Polícia Federal"],
  ]) assert.deepEqual(searchExams([exam(position, institution)], query), [], query);
});

test("busca geral usa palavras inteiras, é cumulativa e ignora a ordem", () => {
  const match = exam("Analista Administrativo", "Tribunal Regional Federal", "FCC", 2022);
  assert.deepEqual(searchExams([match], "2022 tribunal FCC regional"), [match]);
  assert.deepEqual(searchExams([match], "tribunal 2021"), []);
  assert.deepEqual(searchExams([match], "tribun"), []);
});

test("não pesquisa enunciados, identificadores ou campos internos", () => {
  const match = exam("Analista");
  match.questions[0].statement = "Auditor Fiscal e direito tributário";
  for (const query of ["tributário", "proconcursos", "auditor fiscal", "baseKey"]) {
    assert.deepEqual(searchExams([match], query), [], query);
  }
});

test("preserva ordem, identidade, cadernos e todas as questões sem mutação", () => {
  const exams = [exam("Auditor Fiscal", "Estado B"), exam("Auditor Fiscal", "Estado A")];
  for (const entry of exams) {
    Object.freeze(entry.questions);
    Object.freeze(entry);
  }
  Object.freeze(exams);
  const result = searchExams(exams, "auditor fiscal");
  assert.deepEqual(result, exams);
  assert.equal(result[0], exams[0]);
  assert.equal(result[1], exams[1]);
});

test("busca vazia, termos repetidos, ano ausente e catálogo vazio", () => {
  const exams = [exam("Analista", "Órgão", "FCC", null)];
  assert.equal(searchExams(exams, "  "), exams);
  assert.deepEqual(searchExams(exams, "analista analista"), exams);
  assert.deepEqual(searchExams(exams, "2025"), []);
  assert.deepEqual(searchExams([], "auditor fiscal"), []);
});

test("busca pelo rótulo distingue cadernos com os mesmos metadados e mantém a questão comum", () => {
  const common = { question_id: "canonica", question_number: 9, institution: "Tribunal",
    position_name: "Analista Judiciário", exam_board: "FCC", exam_year: 2025 };
  const exams = examIndexes({ items: [], occurrences: [
    { ...common, notebook_id: "a", notebook_label: "Tipo 1 Azul" },
    { ...common, notebook_id: "b", notebook_label: "Tipo 2 Verde", question_number: 2 },
  ] });
  const [blue] = searchExams(exams, "tribunal azul analista judiciario");
  const [green] = searchExams(exams, "tribunal verde analista judiciario");
  assert.equal(blue.indexId, "caderno-a");
  assert.equal(green.indexId, "caderno-b");
  assert.equal(blue.questions[0].id, green.questions[0].id);
  assert.notEqual(blue.questions[0].number, green.questions[0].number);
});