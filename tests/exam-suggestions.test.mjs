import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import * as jsxRuntime from "react/jsx-runtime";
import ts from "typescript";

const source = await readFile(new URL("../src/app/dashboard/questoes/exam-suggestions.tsx", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
const componentModule = { exports: {} };
runInNewContext(compiled, {
  exports: componentModule.exports,
  require(name) {
    if (name === "react/jsx-runtime") return jsxRuntime;
    throw new Error(`Dependência inesperada: ${name}`);
  },
});
const { ExamSuggestions } = componentModule.exports;
const terms = ["auditor fiscal", "técnico judiciário", "analista judiciário", "juiz de direito", "delegado de polícia", "agente de polícia"];

test("seis sugestões literais usam botões acessíveis sempre disponíveis", () => {
  const html = renderToStaticMarkup(ExamSuggestions({ activeSearch: "sem resultados", onSelect() {} }));
  assert.match(html, /role="group" aria-label="Sugestões de busca por cargo"/);
  assert.equal((html.match(/<button /gu) ?? []).length, 6);
  assert.equal((html.match(/type="button"/gu) ?? []).length, 6);
  assert.doesNotMatch(html, /disabled/);
  for (const term of terms) assert.ok(html.includes(`>${term}</button>`), term);
});

test("selecionar uma sugestão envia seu termo literal sem depender de resultados", () => {
  const selected = [];
  const tree = ExamSuggestions({ activeSearch: "", onSelect: (term) => selected.push(term) });
  const buttons = tree.props.children[1].props.children;
  for (const button of buttons) button.props.onClick();
  assert.deepEqual(selected, terms);
});

test("sinaliza a busca ativa mesmo sem acento e com hífen", () => {
  const html = renderToStaticMarkup(ExamSuggestions({ activeSearch: " TÉCNICO-JUDICIARIO ", onSelect() {} }));
  assert.equal((html.match(/aria-pressed="true"/gu) ?? []).length, 1);
  assert.match(html, /aria-pressed="true"[^>]*>técnico judiciário<\/button>/u);
});
