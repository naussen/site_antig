import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { runInNewContext } from "node:vm";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const require = createRequire(import.meta.url);
const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

async function loadComponent(path, name) {
  const source = await read(path);
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const state = [];
  const dialog = { current: { showModalCount: 0, closeCount: 0, showModal() { this.showModalCount++; }, close() { this.closeCount++; } } };
  let index = 0;
  const componentModule = { exports: {} };
  runInNewContext(compiled, {
    exports: componentModule.exports,
    require(dependency) {
      if (dependency === "react") return {
        useRef: () => dialog,
        useState(initial) {
          const slot = index++;
          if (!(slot in state)) state[slot] = initial;
          return [state[slot], (next) => { state[slot] = typeof next === "function" ? next(state[slot]) : next; }];
        },
      };
      if (dependency === "next/link") return { default: ({ href, children, ...props }) => React.createElement("a", { ...props, href }, children) };
      return require(dependency);
    },
  });
  return {
    source,
    dialog,
    render(props) { index = 0; return componentModule.exports[name](props); },
  };
}

function elements(tree) {
  if (!tree || typeof tree !== "object") return [];
  if (Array.isArray(tree)) return tree.flatMap(elements);
  return [tree, ...elements(tree.props?.children)];
}

const libraryProps = {
  topics: [
    { topic_id: "constitucional-01", title: "Direitos e Garantias", discipline: "Constitucional", sections: [{ section_id: "s1", content_unit_id: "u1" }] },
    { topic_id: "constitucional-02", title: "Organização do Estado", discipline: "Constitucional", sections: [{ section_id: "s2", content_unit_id: "u2" }] },
    { topic_id: "civil-01", title: "Pessoas naturais", discipline: "Civil", sections: [{ section_id: "s3", content_unit_id: "u3" }] },
  ],
  options: [{ name: "Constitucional", topics: 2, completed: 1, total: 2 }, { name: "Civil", topics: 1, completed: 0, total: 1 }],
  selectedDiscipline: null,
  progressByTopic: { "constitucional-01": { completedCount: 1, totalCount: 1, percent: 100 } },
  hiddenDisciplineCount: 3,
};

test("a biblioteca começa compacta e abre um diálogo de seleção com fechamento", async () => {
  const component = await loadComponent("src/components/dashboard/discipline-library.tsx", "DisciplineLibrary");
  const tree = component.render(libraryProps);
  const markup = renderToStaticMarkup(tree);
  assert.match(markup, /Escolher disciplina/);
  assert.doesNotMatch(markup, /href="\/constitucional-01"|href="\/civil-01"/);
  const trigger = elements(tree).find((element) => element.type === "button" && element.props["aria-haspopup"] === "dialog");
  trigger.props.onClick();
  assert.equal(component.dialog.current.showModalCount, 1);
  const close = elements(tree).find((element) => element.props?.["aria-label"] === "Fechar seleção de disciplina");
  close.props.onClick();
  assert.equal(component.dialog.current.closeCount, 1);
  assert.match(markup, /<dialog[^>]+aria-labelledby="discipline-selector-title"/);
  assert.match(markup, /3 ocultas/);
});

test("busca no pop-up filtra disciplinas e avisa quando não há resultado", async () => {
  const component = await loadComponent("src/components/dashboard/discipline-library.tsx", "DisciplineLibrary");
  let tree = component.render(libraryProps);
  const input = elements(tree).find((element) => element.type === "input" && element.props.placeholder === "Buscar disciplina");
  input.props.onChange({ target: { value: "CIVIL" } });
  tree = component.render(libraryProps);
  let markup = renderToStaticMarkup(tree);
  assert.match(markup, /disciplina=Civil/);
  assert.doesNotMatch(markup, /disciplina=Constitucional/);
  elements(tree).find((element) => element.type === "input").props.onChange({ target: { value: "inexistente" } });
  markup = renderToStaticMarkup(component.render(libraryProps));
  assert.match(markup, /Nenhuma disciplina encontrada/);
  assert.match(markup, /role="status"/);
});

test("disciplina escolhida exibe só seus resumos e busca ignora acentos", async () => {
  const component = await loadComponent("src/components/dashboard/discipline-library.tsx", "DisciplineLibrary");
  const props = { ...libraryProps, selectedDiscipline: "Constitucional" };
  let tree = component.render(props);
  let markup = renderToStaticMarkup(tree);
  assert.match(markup, /href="\/constitucional-01"/);
  assert.match(markup, /href="\/constitucional-02"/);
  assert.doesNotMatch(markup, /href="\/civil-01"/);
  assert.match(markup, /value="1" max="1"/);
  elements(tree).find((element) => element.type === "input" && element.props.placeholder === "Buscar resumo nesta disciplina").props.onChange({ target: { value: "organizacao" } });
  tree = component.render(props);
  markup = renderToStaticMarkup(tree);
  assert.doesNotMatch(markup, /href="\/constitucional-01"/);
  assert.match(markup, /href="\/constitucional-02"/);
  assert.match(markup, /1 resumo encontrado/);
});

test("trocar disciplina fecha o pop-up e limpa a busca de resumos", async () => {
  const component = await loadComponent("src/components/dashboard/discipline-library.tsx", "DisciplineLibrary");
  const props = { ...libraryProps, selectedDiscipline: "Constitucional" };
  let tree = component.render(props);
  elements(tree).find((element) => element.type === "input" && element.props.placeholder === "Buscar resumo nesta disciplina").props.onChange({ target: { value: "direitos" } });
  tree = component.render(props);
  elements(tree).find((element) => element.props?.href === "/dashboard?disciplina=Civil#biblioteca").props.onClick();
  assert.equal(component.dialog.current.closeCount, 1);
  tree = component.render({ ...props, selectedDiscipline: "Civil" });
  assert.match(renderToStaticMarkup(tree), /href="\/civil-01"/);
});

test("contagens reais e atalhos de notas, realces, revisar e erros são renderizados", async () => {
  const component = await loadComponent("src/components/dashboard/dashboard-overview.tsx", "DashboardOverview");
  const markup = renderToStaticMarkup(component.render({ stats: { read: 15, reviewed: 6, notes: 8, highlights: 9, marked: 2, questions: { answered_questions: 34, total_attempts: 57, error_notebook_count: 4 } } }));
  for (const value of ["15", "6", "8", "9", "2", "34", "57", "4"]) assert.match(markup, new RegExp(`>${value}<`));
  for (const href of ["/dashboard/notas", "/dashboard/realces", "/dashboard/questoes/revisar", "/dashboard/questoes?revisao=errors", "/dashboard/estatisticas"]) assert.ok(markup.includes(`href="${href}"`));
  assert.match(markup, /Minhas NOTAS/);
  assert.match(markup, /REVISAR!/);
  assert.match(markup, /Revisões contam atividades concluídas com flashcards/);
});

test("indicadores indisponíveis mostram travessão e preservam zeros reais", async () => {
  const component = await loadComponent("src/components/dashboard/dashboard-overview.tsx", "DashboardOverview");
  const markup = renderToStaticMarkup(component.render({ stats: { read: 0, reviewed: null, notes: null, highlights: null, marked: null, questions: null } }));
  assert.match(markup, />0</);
  assert.equal((markup.match(/>—</g) ?? []).length, 7);
  assert.match(markup, /temporariamente indisponíveis/);
});

test("dashboard preserva autorização, preferências, rotina, LOA e destaque semanal", async () => {
  const page = await read("src/app/dashboard/page.tsx");
  assert.ok(page.indexOf("await requireContentAccess()") < page.indexOf("loadStudentStats(supabase, user.id)"));
  assert.match(page, /\.eq\("user_id", user.id\)/);
  assert.match(page, /preferredDisciplines.includes\(discipline\)/);
  assert.match(page, /<TodayStudyCard/);
  assert.match(page, /<LoaStudyMission supabase=\{supabase\}/);
  assert.match(page, /<WeeklyExamHighlight \/>/);
  assert.match(page, /<DisciplineLibrary/);
  assert.doesNotMatch(page, /style=\{/);
  for (const href of ["/dashboard/configuracoes", "/dashboard/conta", "/dashboard/assinatura"]) assert.ok(page.includes(href));
});
