import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import test from "node:test";
import ts from "typescript";
import { parseQuestionsHome } from "../src/lib/questions-home.mjs";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const actionSource = await read("src/app/dashboard/configuracoes/questions-home-action.ts");
const compiledAction = ts.transpileModule(actionSource, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;

function createAction({ denied = false, saveError = null } = {}) {
  const calls = [];
  const metadata = { display_name: "Estudante", unrelated_preference: "preservada" };
  const actionModule = { exports: {} };
  runInNewContext(compiledAction, {
    exports: actionModule.exports,
    require(name) {
      if (name === "next/cache") return { revalidatePath: (path) => calls.push(["revalidate", path]) };
      if (name === "@/lib/questions-home.mjs") return { parseQuestionsHome };
      if (name === "@/lib/content-access") return {
        async requireContentAccess() {
          calls.push(["authorize"]);
          if (denied) throw new Error("acesso negado");
          return { supabase: { auth: { async updateUser(payload) {
            calls.push(["updateUser", JSON.parse(JSON.stringify(payload))]);
            if (!saveError) Object.assign(metadata, payload.data);
            return { error: saveError };
          } } } };
        },
      };
      throw new Error(`Dependência inesperada: ${name}`);
    },
  });
  return { action: actionModule.exports.saveQuestionsHome, calls, metadata };
}

function form(value) {
  const data = new FormData();
  if (value !== undefined) data.set("questionsHome", value);
  data.set("user_id", "outra-conta");
  data.set("role", "admin");
  return data;
}

test("página inicial de questões aceita só provas e usa filtros como padrão seguro", () => {
  assert.equal(parseQuestionsHome("provas"), "provas");
  for (const value of ["filtros", undefined, null, {}, [], true, "PROVAS", "toString", "https://exemplo.com", "<script>"]) {
    assert.equal(parseQuestionsHome(value), "filtros");
  }
});

test("salva apenas a preferência da própria conta e preserva outros metadados", async () => {
  for (const value of ["filtros", "provas"]) {
    const { action, calls, metadata } = createAction();
    const state = await action({ status: "idle" }, form(value));
    assert.equal(state.status, "success");
    assert.match(state.message, new RegExp(value === "provas" ? "Provas" : "Filtros"));
    assert.deepEqual(calls, [
      ["authorize"],
      ["updateUser", { data: { pro_questions_home: value } }],
      ["revalidate", "/dashboard/configuracoes"],
      ["revalidate", "/dashboard/questoes"],
    ]);
    assert.deepEqual(metadata, { display_name: "Estudante", unrelated_preference: "preservada", pro_questions_home: value });
  }
});

test("requisições sem acesso não alteram a conta", async () => {
  const { action, calls } = createAction({ denied: true });
  await assert.rejects(action({ status: "idle" }, form("provas")), /acesso negado/);
  assert.deepEqual(calls, [["authorize"]]);
});

test("valores ausentes ou maliciosos não substituem a preferência salva", async () => {
  for (const value of [undefined, "", "admin", "https://exemplo.com", "<script>alert(1)</script>"]) {
    const { action, calls } = createAction();
    const state = await action({ status: "idle" }, form(value));
    assert.equal(state.status, "error");
    assert.deepEqual(calls, [["authorize"]]);
  }
});

test("falha ao salvar tem mensagem segura e não informa sucesso", async () => {
  const { action, calls } = createAction({ saveError: { message: "detalhe interno sensível" } });
  const state = await action({ status: "idle" }, form("provas"));
  assert.equal(state.status, "error");
  assert.doesNotMatch(state.message, /detalhe interno/);
  assert.equal(calls.some(([type]) => type === "revalidate"), false);
});

test("configuração de questões fica fora do formulário geral e anuncia o resultado", async () => {
  const [page, component] = await Promise.all([
    read("src/app/dashboard/configuracoes/page.tsx"),
    read("src/app/dashboard/configuracoes/questions-home-settings.tsx"),
  ]);
  assert.ok(page.indexOf("<QuestionsHomeSettings") > page.indexOf("</PreferencesForm>"));
  assert.ok(page.indexOf("<FeaturedLawsSettings") > page.indexOf("</PreferencesForm>"));
  assert.match(page, /parseQuestionsHome\(user\.user_metadata\?\.pro_questions_home\)/);
  assert.match(component, /role=\{state.status === "error" \? "alert" : "status"\}/);
  assert.match(component, /disabled=\{pending\}/);
  assert.doesNotMatch(component, /style=|dangerouslySetInnerHTML|innerHTML/);
});
