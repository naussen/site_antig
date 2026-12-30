import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { parseFeaturedLaws, readFeaturedLaws } from "../src/lib/featured-laws.mjs";

test("aceita zero a cinco leis e copia a preferência sem modificá-la", () => {
  const slugs = ["codigo-civil", "codigo-penal", "ctn", "cpc", "cpp"];
  assert.deepEqual(parseFeaturedLaws([]), []);
  assert.deepEqual(parseFeaturedLaws(slugs), slugs);
  assert.notEqual(parseFeaturedLaws(slugs), slugs);
});

test("rejeita excesso, duplicatas, CF e payloads maliciosos", () => {
  for (const value of [null, {}, "codigo-civil", ["cf-88"], ["codigo-civil", "codigo-civil"], Array.from({ length: 6 }, (_, index) => `lei-${index}`), ["../cf-88"], ["javascript:alert(1)"], ["<script>"], [1], [""], ["A"], ["lei--um"], ["a".repeat(161)]]) {
    assert.equal(parseFeaturedLaws(value), null, JSON.stringify(value));
  }
});

test("leitura ignora lei retirada e metadados inválidos sem promover acesso", () => {
  assert.deepEqual(readFeaturedLaws(["codigo-civil", "lei-retirada"], ["codigo-civil"]), ["codigo-civil"]);
  assert.deepEqual(readFeaturedLaws(["cf-88", "codigo-civil"], ["cf-88", "codigo-civil"]), []);
  assert.deepEqual(readFeaturedLaws(undefined, ["codigo-civil"]), []);
});

test("gravação exige acesso da própria sessão e valida o catálogo antes de salvar", async () => {
  const source = await readFile(new URL("../src/app/dashboard/configuracoes/featured-laws-action.ts", import.meta.url), "utf8");
  assert.ok(source.indexOf("await requireContentAccess()") < source.indexOf("formData.getAll"));
  assert.ok(source.indexOf("!published.has(slug)") < source.indexOf("supabase.auth.updateUser"));
  assert.match(source, /updateUser\(\{ data: \{ pro_featured_laws: slugs \} \}\)/);
  assert.doesNotMatch(source, /createAdminClient|user_id|app_metadata/);
  const query = await readFile(new URL("../src/lib/featured-laws-data.ts", import.meta.url), "utf8");
  assert.match(query, /\.eq\("status", "published"\)/);
  assert.match(query, /\.eq\("current_version.status", "published"\)/);
  assert.doesNotMatch(query, /legal_fragments!inner/);
});

test("busca mantém inputs montados para preservar seleções ocultas no envio", async () => {
  const source = await readFile(new URL("../src/app/dashboard/configuracoes/featured-laws-form.tsx", import.meta.url), "utf8");
  assert.match(source, /laws\.map\(/);
  assert.match(source, /hidden=\{!matches\(law\)\}/);
  assert.doesNotMatch(source, /laws\.filter/);
  assert.match(source, /type="checkbox" name="featuredLaw"/);
});
