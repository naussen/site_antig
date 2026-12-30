import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { getWeeklyExams } from "../src/lib/weekly-exams.mjs";

test("cadernos semanais usam somente identificadores distintos do catálogo", async () => {
  const csv = await readFile(new URL("../docs/controle/2026-12-28-execucao-lancamento/resultados/T01-ATUAL-CATALOGO.csv", import.meta.url), "utf8");
  const catalog = new Set(csv.match(/proconcursos:v2:[a-f0-9]{12}:\d+/g));
  const exams = getWeeklyExams();
  const ids = exams.flatMap(exam => exam.identifiers);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(exams.map(exam => exam.title)).size, exams.length);
  assert.ok(exams.length && exams.every(exam => exam.identifiers.length && exam.identifiers.every(id => id.startsWith("proconcursos:v2:" + exam.id + ":") && catalog.has(id))));
});

test("contagens privadas filtram cada conta e falhas não viram números fictícios", async () => {
  const source = await readFile(new URL("../src/lib/student-stats.ts", import.meta.url), "utf8");
  const exports = {};
  runInNewContext(ts.transpileModule(source, { compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022} }).outputText, {exports, require: name => assert.equal(name, "server-only")});
  for (const id of ["aluna", "aluno"]) {
    let queries = 0;
    const client = {
      from() {
        return { select() {return this;}, neq(){return this;}, eq(field, value){
          if(field === "user_id"){ assert.equal(value, id); queries++; this.count = id === "aluna" ? 2 : 0; }
          return this;
        }};
      },
      rpc() { return {error: true}; },
    };
    const stats = await exports.loadStudentStats(client, id);
    assert.equal(queries, 4);
    assert.equal(stats.highlights, id === "aluna" ? 2 : 0);
    assert.equal(stats.marked, null);
    assert.equal(stats.questions, null);
  }
});
