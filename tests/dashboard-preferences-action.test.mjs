import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";
import * as startPages from "../src/lib/user-start-page.mjs";

const source = await readFile(new URL("../src/app/actions/dashboard-preferences.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;

function setup({ metadata = {}, writeError = null, metadataError = null, topicsError = null } = {}) {
  const writes = [];
  const metadataWrites = [];
  const revalidated = [];
  const supabase = {
    from(table) {
      if (table === "topics") {
        return { select: () => ({ is: async () => ({ data: [{ discipline: "Português" }, { discipline: "Direito" }], error: topicsError }) }) };
      }
      assert.equal(table, "user_dashboard_preferences");
      return { upsert: async (data, options) => { writes.push({ data, options }); return { error: writeError }; } };
    },
    auth: { updateUser: async (data) => { metadataWrites.push(data); return { error: metadataError }; } },
  };
  const actionModule = { exports: {} };
  const dependencies = {
    "next/cache": { revalidatePath: (path) => revalidated.push(path) },
    "@/lib/content-access": { requireContentAccess: async () => ({ supabase, user: { id: "session-user", user_metadata: metadata } }) },
    "@/lib/user-start-page.mjs": startPages,
    "@/lib/supabase/errors": { getSafeSupabaseErrorCode: () => "safe", isMissingColumnError: () => false, isMissingTableError: () => false },
  };
  vm.runInNewContext(compiled, { module: actionModule, exports: actionModule.exports, require: (name) => {
    assert.ok(Object.hasOwn(dependencies, name), name);
    return dependencies[name];
  }, console: { error() {} } });
  return { save: actionModule.exports.saveDashboardPreferences, writes, metadataWrites, revalidated };
}

const form = (startPage) => {
  const result = new FormData();
  if (startPage !== undefined) result.set("startPage", startPage);
  result.append("disciplines", "Português");
  return result;
};

test("salva Questões sem ultrapassar o contrato atual do banco", async () => {
  const state = setup();
  const result = await state.save({ status: "idle" }, form("questoes"));
  assert.equal(result.status, "success");
  assert.equal(state.writes[0].data.start_module, "resumos");
  assert.equal(state.writes[0].data.start_discipline, null);
  assert.equal(state.metadataWrites[0].data.pro_start_page, "questoes");
});

test("sair de Questões remove a preferência especial", async () => {
  const state = setup({ metadata: { pro_start_page: "questoes" } });
  assert.equal((await state.save({ status: "idle" }, form("legis"))).status, "success");
  assert.equal(state.writes[0].data.start_module, "legis");
  assert.equal(state.metadataWrites[0].data.pro_start_page, null);
});

test("salvar disciplinas preserva o destino e não regrava metadados desnecessariamente", async () => {
  for (const startPage of [undefined, "questoes"]) {
    const state = setup({ metadata: { pro_start_page: "questoes" } });
    await state.save({ status: "idle" }, form(startPage));
    assert.equal(state.metadataWrites.length, 0);
    if (startPage === undefined) assert.equal(Object.hasOwn(state.writes[0].data, "start_module"), false);
  }
});

test("salva apenas disciplinas conhecidas para o usuário da sessão", async () => {
  const state = setup();
  const input = form("resumos");
  input.append("disciplines", "inexistente");
  input.append("disciplines", "Português");
  input.set("user_id", "outro-usuario");
  await state.save({ status: "idle" }, input);
  assert.equal(state.writes[0].data.user_id, "session-user");
  assert.deepEqual(Array.from(state.writes[0].data.visible_disciplines), ["Português"]);
  assert.equal(state.metadataWrites.length, 0);
});

test("falhas esperadas retornam feedback e não indicam sucesso", async () => {
  for (const error of [{ writeError: { code: "error" } }, { topicsError: { code: "error" } }, { metadataError: { code: "error" } }]) {
    const state = setup(error);
    const result = await state.save({ status: "idle" }, form("questoes"));
    assert.equal(result.status, "error");
    assert.ok(result.message);
  }
});

test("falha no banco não altera metadados", async () => {
  const state = setup({ writeError: { code: "error" } });
  await state.save({ status: "idle" }, form("questoes"));
  assert.equal(state.metadataWrites.length, 0);
});
