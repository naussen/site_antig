import assert from "node:assert/strict";
import test from "node:test";
import {
  parseStartPageSelection,
  resolveUserStartPath,
} from "../src/lib/user-start-page.mjs";
import { resolveReturnUrl } from "../src/lib/return-paths.mjs";

test("resolve somente as páginas iniciais permitidas", () => {
  assert.equal(resolveUserStartPath({ start_module: "legis" }), "/legis");
  assert.equal(resolveUserStartPath({ start_module: "questoes" }), "/resumos/dashboard/questoes");
  assert.equal(resolveUserStartPath({ start_module: "notas" }), "/dashboard/notas");
  assert.equal(resolveUserStartPath({ start_module: "configuracoes" }), "/dashboard/configuracoes");
  assert.equal(resolveUserStartPath({ start_module: "resumos", start_discipline: "Direito Constitucional" }), "/resumos/dashboard");
  assert.equal(resolveUserStartPath({ start_module: "toString" }), "/resumos/dashboard");
  assert.equal(resolveUserStartPath({ start_module: "externo" }), "/resumos/dashboard");
});

test("aceita somente destinos de página inicial ao salvar", () => {
  assert.deepEqual(parseStartPageSelection("questoes"), {
    startModule: "questoes",
    startDiscipline: null,
  });
  assert.deepEqual(parseStartPageSelection("notas"), {
    startModule: "notas",
    startDiscipline: null,
  });
  assert.deepEqual(parseStartPageSelection("configuracoes"), {
    startModule: "configuracoes",
    startDiscipline: null,
  });
  assert.deepEqual(parseStartPageSelection("disciplina:Português"), {
    startModule: "resumos",
    startDiscipline: null,
  });
  assert.deepEqual(parseStartPageSelection("toString"), {
    startModule: "resumos",
    startDiscipline: null,
  });
});

test("metadados de Questões apontam para rota interna compatível com callback", () => {
  const path = resolveUserStartPath({ start_module: "resumos" }, { pro_start_page: "questoes" });
  assert.equal(path, "/resumos/dashboard/questoes");
  assert.equal(resolveReturnUrl(path, "https://preview.example/resumos/auth/callback").href,
    "https://preview.example/resumos/dashboard/questoes");
  assert.equal(resolveUserStartPath(null, { pro_start_page: "questoes" }), path);
});

test("metadados desconhecidos não substituem destino validado", () => {
  for (const pro_start_page of ["https://evil.example", "//evil.example", "__proto__", "toString", null, 1]) {
    assert.equal(resolveUserStartPath({ start_module: "legis" }, { pro_start_page }), "/legis");
  }
});
