import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import * as catalog from "../src/app/dashboard/questoes/exams-catalog.mjs";
import { searchExams } from "../src/app/dashboard/questoes/exam-search.mjs";

const source = await readFile("src/app/dashboard/questoes/exam-loader.ts", "utf8");
function load(createAdminClient) {
  const exports = {};
  runInNewContext(ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
  } }).outputText, { exports, require(name) {
    if (name === "server-only") return {};
    if (name === "./exams-catalog.mjs") return catalog;
    assert.equal(name, "@/lib/supabase/admin");
    return { createAdminClient };
  } });
  return exports;
}

test("catálogo privado percorre páginas curtas, respeita publicação e ocultação de cada conta", async () => {
  const rows = Array.from({ length: 75 }, (_, i) => ({
    id: String(i).padStart(3,"0"), status: i === 74 ? "draft" : "published",
    external_id: "proconcursos:v2:caderno:" + i, exam_board: "FCC", institution: "Receita",
    position_name: "Auditor fiscal", exam_year: 2025,
  }));
  const preferences = [{user_id:"a",question_id:"001",hidden_at:"hoje"}];
  const { examSummaries } = load(() => ({from(table) {
    let list = table === "questions" ? rows : preferences;
    return {
      select(fields){assert.equal(fields,table === "questions" ? "id,external_id,exam_board,institution,position_name,exam_year" : "question_id");return this;},
      eq(key,v){list=list.filter(row=>row[key]===v);return this;},
      gt(key,v){list=list.filter(row=>row[key]>v);return this;},
      not(){return this;},order(){return this;},limit(){return this;},
      then(resolve){return Promise.resolve({data:list.slice(0,12),error:null}).then(resolve);},
    };
  }}));
  const supabase = { rpc: async () => ({ error: { code: "PGRST202" } }) };
  const a = await examSummaries({user:{id:"a"},supabase});
  const b = await examSummaries({user:{id:"b"},supabase});
  assert.equal(a[0].count,73);
  assert.equal(b[0].count,74);
  assert.ok(!("questions" in a[0]));
});

test("consulta alternativa autenticada rejeita cursor repetido em vez de anunciar catálogo incompleto",async()=>{
  const {loadExamCatalog}=load(()=>{throw Error("sem configuração");});
  const supabase={rpc:async (name) => name === "list_question_exam_occurrences"
    ? { data: [] } : { data: { items: [], next_cursor: "mesmo" } }};
  await assert.rejects(loadExamCatalog({user:{id:"a"},supabase}),/repetida/);
});

test("catálogo de 28/12 mantém 15 cadernos e diferencia auditor de auditor fiscal",async()=>{
  const data=JSON.parse(await readFile("docs/controle/2026-12-28-execucao-lancamento/resultados/T01-ATUAL-EXTRATO-QUESTOES-LEGIS.json","utf8"));
  const exams=catalog.groupExamQuestions(data.questoes);
  assert.equal(exams.length,15);
  assert.equal(searchExams(exams,"auditor").length,6);
  assert.equal(searchExams(exams,"auditor fiscal").length,5);
  assert.equal(searchExams(exams,"auditor fiscal").flatMap(e=>e.questions).length,346);
});

test("índice estruturado consulta apenas o caderno solicitado e segue o cursor de ocorrências", async () => {
  const { loadExamCatalog } = load(() => assert.fail("consulta legada indevida"));
  const calls = [];
  const row = { occurrence_id: "ocorrencia-1" };
  const supabase = { rpc: async (name, args) => {
    assert.equal(name, "list_question_exam_occurrences");
    calls.push(args.p_after_id);
    assert.equal(args.p_notebook_id, "caderno-1");
    return { data: args.p_after_id ? [] : [row] };
  } };
  const result = await loadExamCatalog({ supabase }, "caderno-1");
  assert.equal(result.items.length, 0);
  assert.equal(result.occurrences[0], row);
  assert.deepEqual(calls, [null, "ocorrencia-1"]);
});

test("falha de autorização da consulta estruturada não é tratada como migration ausente", async () => {
  const { loadExamCatalog } = load(() => assert.fail("consulta legada indevida"));
  const supabase = { rpc: async () => ({ error: { code: "42501" } }) };
  await assert.rejects(loadExamCatalog({ supabase }, "caderno-1"), /indisponíveis/);
});