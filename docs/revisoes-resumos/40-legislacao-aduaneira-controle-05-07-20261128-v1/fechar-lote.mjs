import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { createClient } from 'file:///C:/PRO/site/node_modules/@supabase/supabase-js/dist/index.mjs';
import { fetchState } from '../../../saneamento-onda-5/manifesto-preparacao-onda5.mjs';
import { normalizeSectionContent, sha256 } from '../../../saneamento-onda-4/manifesto_saneamento_onda4.mjs';

const folder = import.meta.dirname;
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const fileHash = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');

const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
);

const [adu, fin, eth] = await Promise.all([
  fetchState(sb, [{ discipline: 'Legislação Aduaneira' }]),
  fetchState(sb, [{ discipline: 'Finanças Públicas' }]),
  fetchState(sb, [{ discipline: 'Ética no Serviço Público' }]),
]);

assert.equal(adu.topics.length, 5);
assert.equal(adu.sections.length, 31);
assert.equal(fin.topics.length, 1);
assert.equal(fin.sections.length, 7);
assert.equal(eth.sections.length, 20);

const finMat = read(`${folder}/../../36-financas-publicas/aceite-documental-20261126/matriz-aceite.json`);
for (const r of finMat.sections) {
  const row = fin.sections.find((s) => s.section_id === r.section_id);
  assert.ok(row);
  assert.equal(row.current_revision_id, r.current_revision_id);
  assert.equal(sha256(normalizeSectionContent(row)), r.content_sha256);
}

const ethMat = read(`${folder}/../../35-etica-no-servico-publico/aceite-documental-20261125/matriz-aceite.json`);
for (const r of ethMat.sections) {
  const row = eth.sections.find((s) => s.section_id === r.section_id);
  assert.ok(row);
  assert.equal(row.current_revision_id, r.current_revision_id);
  assert.equal(sha256(normalizeSectionContent(row)), r.content_sha256);
}

const topic1Cp = read(`${folder}/../jurisdicao-01-05-20261126/checkpoint.json`);
for (const r of topic1Cp.revisions) {
  const row = adu.sections.find((s) => s.section_id === r.section_id);
  assert.ok(row);
  assert.equal(row.current_revision_id, r.current_revision_id);
  assert.equal(sha256(normalizeSectionContent(row)), r.content_sha256);
}

const trib0104Cp = read(`${folder}/../tributos-01-04-20261128/checkpoint.json`);
for (const r of trib0104Cp.revisions) {
  const row = adu.sections.find((s) => s.section_id === r.section_id);
  assert.ok(row);
  assert.equal(row.current_revision_id, r.current_revision_id);
  assert.equal(sha256(normalizeSectionContent(row)), r.content_sha256);
}

const trib0506Cp = read(`${folder}/../tributos-05-06-20261128-v1/checkpoint.json`);
const rev05 = trib0506Cp.revisions.find((r) => r.section_id === 'tributos-incidentes-no-comercio-exterior-sec-05');
const row05 = adu.sections.find((s) => s.section_id === rev05.section_id);
assert.ok(row05);
assert.equal(row05.current_revision_id, rev05.current_revision_id);
assert.equal(sha256(normalizeSectionContent(row05)), rev05.content_sha256);

const trib06CompCp = read(`${folder}/../tributos-06-complemento-20261128-v1/checkpoint.json`);
const rev06 = trib06CompCp.revisions[0];
const row06 = adu.sections.find((s) => s.section_id === rev06.section_id);
assert.ok(row06);
assert.equal(row06.current_revision_id, rev06.current_revision_id);
assert.equal(sha256(normalizeSectionContent(row06)), rev06.content_sha256);

const c0104Cp = read(`${folder}/../controle-01-04-20261128-v1/checkpoint.json`);
for (const r of c0104Cp.revisions) {
  const row = adu.sections.find((s) => s.section_id === r.section_id);
  assert.ok(row);
  assert.equal(row.current_revision_id, r.current_revision_id);
  assert.equal(sha256(normalizeSectionContent(row)), r.content_sha256);
}

const revSec = read(`${folder}/secoes-revisadas.json`);
const rec = read(`${folder}/reconciliacao.json`);
const pre = read(`${folder}/preimagem.json`);
const prep = read(`${folder}/preparacao.json`);
const manifest = read(`${folder}/manifesto.json`);

const scopeIds = revSec.map((x) => x.section_id);
const scopeRows = adu.sections
  .filter((s) => scopeIds.includes(s.section_id))
  .sort((a, b) => a.sort_order - b.sort_order);
assert.equal(scopeRows.length, 3);

const coverage = scopeRows.map((s) => {
  const expected = revSec.find((x) => x.section_id === s.section_id);
  assert.ok(expected);
  const contentSha = sha256(normalizeSectionContent(s));
  assert.equal(contentSha, sha256(normalizeSectionContent(expected)));
  return {
    section_id: s.section_id,
    title: s.title,
    sort_order: s.sort_order,
    content_unit_id: s.content_unit_id,
    stable_key: s.stable_key,
    batch: 'controle-05-07-20261128-v1',
    editorial_disposition: 'corrigida_publicada_reconciliada',
    before_revision_id: pre.sections.find((x) => x.section_id === s.section_id).current_revision_id,
    current_revision_id: s.current_revision_id,
    content_sha256: contentSha,
    callouts: s.callouts.length,
    mermaid: Boolean(s.mermaid_mindmap),
    mnemonics: s.mnemonics.length,
    flashcards: s.flashcards.length,
    visual_checks: 6,
  };
});

const suitePath = 'C:/PRO/revisoes-resumos/orquestracao-03-54/saneamento-onda-7/36-financas-publicas/secoes-01-04-20261126/test-content.txt';
const testesValidacao = {
  content_tests_passed_reused: 44,
  suite_ran_in: '../../36-financas-publicas/secoes-01-04-20261126/test-content.txt',
  suite_sha256: fileHash(suitePath),
  reuse_reason: 'Nenhum código de aplicação, importador, validador Mermaid ou CSS alterado desde a suíte de 44 testes (render-proveniencia.json comprova paridade SHA-256 dos 6 arquivos de estudo/segurança contra o checkout limpo de origin/main). As validações específicas deste lote de Controle Aduaneiro 05–07 (segurança Mermaid nos 3 mapas + 4 payloads maliciosos rejeitados, dry-run do CLI com as 7 seções do Tópico 3 completo, CAS negativo, 18 combinações visuais e 18 verificações de zoom/overlay nos 3 mapas Mermaid) foram executadas integralmente.',
  malicious_mermaid_rejected_in_prepare: prep.maliciousRejected,
  cas_incorrect_revision_rows: 0,
  effective_visual_combinations: 18,
  zoom_overlay_checks: 18,
};
fs.writeFileSync(`${folder}/testes-validacao.json`, JSON.stringify(testesValidacao, null, 2) + '\n');

const gatePublicacao = {
  reviewed_sections: 3,
  changed_sections: 3,
  visual_effective: 18,
  zoom_overlay: 18,
  content_tests_passed_reused: 44,
  malicious_mermaid_rejected: prep.maliciousRejected,
  negative_cas_zero_rows: true,
  cli_dry_run_passed: true,
  active_proposal: 'controle-05-07-20261128-v1',
  manifest_sha256: manifest.manifest_sha256,
  preimage_and_revision_guard: '31 revisões de Legislação Aduaneira (3 atualizadas por CAS em Controle Aduaneiro 05–07 concluindo 7/7 do Tópico 3, 4 preservadas de Controle Aduaneiro 01–04, 6 preservadas de Tributos 01–06 incluindo complemento 06, 5 preservadas de Jurisdição 01–05 e 13 preservadas nos tópicos 04–05), 7 de Finanças Públicas e 20 de Ética conferidas antes e depois da escrita',
};
fs.writeFileSync(`${folder}/gate-publicacao.json`, JSON.stringify(gatePublicacao, null, 2) + '\n');

const coberturaLote = {
  checkedAt: new Date().toISOString(),
  ok: true,
  discipline: 'Legislação Aduaneira',
  topic_id: 'controle-aduaneiro-de-mercadorias',
  topic_title: 'Controle Aduaneiro de Mercadorias',
  reviewedSectionsInBatch: 3,
  totalSectionsInTopic: 7,
  remainingSectionsInTopic: [],
  topic3Complete: true,
  reviewedSectionsInDisciplineCumulative: 18,
  totalActiveSectionsInDiscipline: 31,
  remainingUnreviewedSectionsInDiscipline: 13,
  topic1Jurisdicao5Preserved: true,
  topic2Tributos6Preserved: true,
  topic3Controle0104Preserved: true,
  prior28OutsideScopePreserved: true,
  financas7Preserved: true,
  ethics20Preserved: true,
  coverage,
};
fs.writeFileSync(`${folder}/cobertura-controle-05-07.json`, JSON.stringify(coberturaLote, null, 2) + '\n');

const checkpoint = {
  date: '2026-11-28',
  sources_checked_on: '2026-11-28',
  status: 'revisado_publicado_reconciliado_parcial',
  discipline: 'Legislação Aduaneira',
  report: '40-legislacao-aduaneira.md',
  topic_id: 'controle-aduaneiro-de-mercadorias',
  topic_title: 'Controle Aduaneiro de Mercadorias',
  reviewed_sections: coverage.map((c) => c.section_id),
  changed_sections: coverage.map((c) => c.section_id),
  unchanged_reviewed_sections: [],
  remaining_in_topic: [],
  topic_complete: true,
  components: {
    texts_reviewed: 3,
    texts_changed: 3,
    callouts_reviewed_original: prep.callouts_reviewed_original,
    callouts_total_final: prep.callouts_total_final,
    callouts_changed: prep.callouts_changed,
    maps_reviewed: 3,
    maps_changed: prep.maps_changed,
    tables_reviewed_original: 1,
    tables_total_final: 2,
    tables_changed: 2,
    formulas_reviewed: 0,
    formulas_changed: 0,
    mnemonics_reviewed: 0,
    mnemonics_changed: 0,
    quant_charts_reviewed: 0,
    flashcards: 0,
  },
  manifest_sha256: manifest.manifest_sha256,
  after_controle_05_07_sha256: rec.after_controle_05_07_sha256,
  after_topic3_complete_sha256: rec.after_topic3_complete_sha256,
  full_discipline_sha256: rec.full_discipline_sha256,
  revisions: rec.updated_section_revisions,
  preserved_outside_scope_revision_ids: 28,
  topic1_jurisdicao_5_preserved: true,
  topic2_tributos_6_preserved: true,
  topic3_controle_01_04_preserved: true,
  financas7_contents_and_revisions_preserved: true,
  financas_report_sha256: fileHash('C:/PRO/revisoes-resumos/36-financas-publicas.md'),
  ethics20_contents_and_revisions_preserved: true,
  ethics_report_sha256: fileHash('C:/PRO/revisoes-resumos/35-etica-no-servico-publico.md'),
  bindings_preserved: true,
  dry_run_sections: 7,
  scope_review_sections: 3,
  validation: {
    content_tests_passed_reused: 44,
    malicious_mermaid_rejected: prep.maliciousRejected,
    negative_cas_rows: 0,
    visual_combinations_effective: 18,
    zoom_overlay: 18,
    reconciled: true,
  },
  application: 'três CAS sequenciais existentes por identidade/revisão esperada (createStore.cas + apply) com pré-imagem integral de 31 seções, preflight final, diário sincronizado (aplicacao.jsonl) e reconciliação independente; não constitui transação única entre as três seções',
  active_version: 'controle-05-07-20261128-v1',
  application_changes: false,
  student_check: 'dispensado; visual local não é smoke autenticado',
  cumulative_reviewed: 18,
  total_active_sections: 31,
  remaining_unreviewed: [
    'regimes-aduaneiros (12 seções)',
    'infracoes-e-penalidades-aduaneiras (1 seção)',
  ],
  discipline_complete: false,
  queue_status: '[~] parcial (18/31 seções revisadas/publicadas/reconciliadas; Tópicos 1, 2 e 3 completos: 5/5 + 6/6 + 7/7; restam 13 seções nos Tópicos 4 e 5)',
  queue_counts: {
    accepted: 26,
    partial: 23,
    not_started: 5,
  },
  stop: true,
};
fs.writeFileSync(`${folder}/checkpoint.json`, JSON.stringify(checkpoint, null, 2) + '\n');
console.log(JSON.stringify({ ok: true, callouts_changed: prep.callouts_changed, maps_changed: prep.maps_changed, revisions: rec.updated_section_revisions }));
