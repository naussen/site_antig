import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { runInNewContext } from "node:vm";
import test from "node:test";
import ts from "typescript";
import * as catalogFunctions from "../src/app/dashboard/questoes/exams-catalog.mjs";

const require = createRequire(import.meta.url);
const source = await readFile(new URL("../src/app/dashboard/questoes/provas/[id]/page.tsx", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
const ids = ["12345678-1234-4234-8234-123456789001", "12345678-1234-4234-8234-123456789002", "12345678-1234-4234-8234-123456789003"];
const item = (id, number, patch = {}) => ({ id, external_id: `proconcursos:v2:tribunal:${number}`, institution: "Tribunal", position_name: "Analista", exam_board: "FCC", exam_year: 2025, ...patch });

function setup({ items = [], occurrences = [], denied = false, failure = false } = {}) {
  const events = [];
  const access = { user: { id: "user" }, supabase: {} };
  const exports = {};
  runInNewContext(compiled, {
    exports,
    URLSearchParams,
    require(name) {
      if (name === "@/lib/content-access") return { requireContentAccess: async () => {
        events.push("access");
        if (denied) throw new Error("login required");
        return access;
      } };
      if (name === "../../exam-loader") return { loadExamCatalog: async (received) => {
        events.push("catalog");
        assert.equal(received, access);
        if (failure) throw new Error("catalog unavailable");
        return { items, occurrences, next_cursor: null, total_count: items.length };
      } };
      if (name === "../../exams-catalog.mjs") return catalogFunctions;
      if (name === "next/navigation") return { notFound() { throw new Error("not found"); } };
      if (name === "next/link") return { default: "mock-link" };
      return require(name);
    },
  });
  return { events, render: (id = ids[0], q) => exports.default({ params: Promise.resolve({ id }), searchParams: Promise.resolve({ q }) }) };
}

function elements(tree) {
  if (!tree || typeof tree !== "object") return [];
  if (Array.isArray(tree)) return tree.flatMap(elements);
  return [tree, ...elements(tree.props?.children)];
}

test("índice exige acesso antes de consultar catálogo e não mascara falha de autenticação", async () => {
  const page = setup({ denied: true });
  await assert.rejects(page.render(), /login required/);
  assert.deepEqual(page.events, ["access"]);
});

test("UUID inválido e questão ausente exibem página não encontrada", async () => {
  const invalid = setup();
  await assert.rejects(invalid.render("<script>"), /not found/);
  assert.deepEqual(invalid.events, ["access"]);
  const missing = setup({ items: [item(ids[1], 5)] });
  await assert.rejects(missing.render(), /not found/);
  assert.deepEqual(missing.events, ["access", "catalog"]);
});

test("índice contém só o grupo da âncora, ordena pelo número original e abre questão exata", async () => {
  const page = setup({ items: [item(ids[0], 12), item(ids[2], 1, { position_name: "Técnico" }), item(ids[1], 2)] });
  const tree = await page.render();
  const links = elements(tree).filter((element) => element.type === "mock-link");
  assert.equal(links.length, 3);
  assert.deepEqual(links.slice(1).map(({ props }) => props.children), ["Questão 2", "Questão 12"]);
  assert.deepEqual(links.slice(1).map(({ props }) => props.href), [`/dashboard/questoes?id=${ids[1]}`, `/dashboard/questoes?id=${ids[0]}`]);
  assert.ok(links.every(({ props }) => props.prefetch === false));
  assert.equal(links[0].props.href, "/dashboard/questoes?inicio=provas");
});

test("voltar preserva termo de busca codificado sem criar parâmetros extras", async () => {
  const page = setup({ items: [item(ids[0], 12)] });
  const tree = await page.render(ids[0], "Órgão & cargo=analista");
  const back = elements(tree).find((element) => element.type === "mock-link");
  const parsed = new URL(back.props.href, "https://example.test");
  assert.equal(parsed.searchParams.get("q"), "Órgão & cargo=analista");
  assert.deepEqual([...parsed.searchParams.keys()], ["inicio", "q"]);
});

test("falha no catálogo não é anunciada como prova inexistente", async () => {
  const page = setup({ failure: true });
  await assert.rejects(page.render(), /catalog unavailable/);
});

test("cadernos com uma questão comum mostram seus próprios números e o mesmo link de resposta", async () => {
  const occurrence = { question_id: ids[0], institution: "Tribunal", position_name: "Analista",
    exam_board: "FCC", exam_year: 2025 };
  const page = setup({
    items: [item(ids[0], 42)],
    occurrences: [
      { ...occurrence, notebook_id: ids[1], notebook_label: "Azul", question_number: 12 },
      { ...occurrence, notebook_id: ids[2], notebook_label: "Verde", question_number: 2 },
      { ...occurrence, notebook_id: ids[1], question_id: ids[2], notebook_label: "Azul", question_number: 1 },
    ],
  });
  const links = async (id) => elements(await page.render(id)).filter(({ type }) => type === "mock-link").slice(1);
  const azul = await links(`caderno-${ids[1]}`);
  const verde = await links(`caderno-${ids[2]}`);
  const legacy = await links(ids[0]);
  assert.deepEqual(azul.map(({ props }) => props.children), ["Questão 1", "Questão 12"]);
  assert.deepEqual(verde.map(({ props }) => props.children), ["Questão 2"]);
  assert.deepEqual(legacy.map(({ props }) => props.children), ["Questão 42"]);
  assert.equal(azul[1].props.href, verde[0].props.href);
  assert.equal(verde[0].props.href, legacy[0].props.href);
});