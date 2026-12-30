import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const samples = read("../src/lib/study-samples.json");
const catalog = read("../docs/controle/2026-12-28-execucao-lancamento/resultados/T01-ATUAL-EXTRATO-RESUMOS.json");

test("degustação contém só as três seções selecionadas, iguais às seções ativas do acervo", () => {
  assert.deepEqual(samples.map(sample => sample.id), [
    "principios-fundamentais-sec-02",
    "disposicoes-gerais-art-1-sec-01",
    "amostragem-sec-03",
  ]);
  for (const sample of samples) {
    assert.deepEqual(Object.keys(sample).sort(), ["content", "discipline", "flashcards", "id", "title", "topic"]);
    const topic = catalog.items.find(item => item.topic_id === sample.id.split("-sec-")[0]);
    assert.equal(topic.archived_at, null);
    assert.equal(sample.discipline, topic.discipline);
    assert.equal(sample.topic, topic.title);
    const section = topic.sections.find(item => item.section_id === sample.id);
    assert.equal(sample.title, section.title);
    assert.equal(createHash("sha256").update(sample.content).digest("hex"), section.text_sha256);
    assert.equal(sample.flashcards.length, section.flashcards);
    for (const card of sample.flashcards) {
      assert.deepEqual(Object.keys(card).sort(), ["answer", "question"]);
      assert.match(card.question, /^\[CERTO\/ERRADO\] .+/u);
      assert.match(card.answer, /^Gabarito: (CERTO|ERRADO)\. Justificativa: .+/u);
    }
  }
});
