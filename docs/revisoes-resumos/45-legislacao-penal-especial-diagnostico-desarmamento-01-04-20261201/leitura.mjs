import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { createClient } from 'file:///C:/PRO/site/node_modules/@supabase/supabase-js/dist/index.mjs';
import { fetchState } from '../../../saneamento-onda-5/manifesto-preparacao-onda5.mjs';
import { normalizeSectionContent, sha256 } from '../../../saneamento-onda-4/manifesto_saneamento_onda4.mjs';
import { getMermaidSecurityIssue } from 'file:///C:/PRO/site/src/lib/mermaid/security.mjs';

const folder = import.meta.dirname;
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const fileSha256 = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');

const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
);

const [actual45, aduaneira, financas, ethics] = await Promise.all([
  fetchState(sb, [{ discipline: 'Legislação Penal Especial' }]),
  fetchState(sb, [{ discipline: 'Legislação Aduaneira' }]),
  fetchState(sb, [{ discipline: 'Finanças Públicas' }]),
  fetchState(sb, [{ discipline: 'Ética no Serviço Público' }]),
]);

const { data: rawTopics45, error: rawTopErr } = await sb
  .from('topics')
  .select('topic_id,discipline,title,sort_order,archived_at')
  .eq('discipline', 'Legislação Penal Especial')
  .order('sort_order', { ascending: true })
  .order('topic_id', { ascending: true });
assert.ifError(rawTopErr);

const topicIds45 = rawTopics45.map((t) => t.topic_id);
const [rawSecRes, qRelRes, tdRelRes, redirRes] = await Promise.all([
  sb.from('sections').select('section_id,topic_id,archived_at,current_revision_id').in('topic_id', topicIds45),
  sb.from('question_topic_relations').select('question_id,topic_id').in('topic_id', topicIds45),
  sb.from('topic_discipline_relations').select('topic_id,discipline_id,is_primary').in('topic_id', topicIds45),
  sb.from('topic_id_redirects').select('*').or(`old_topic_id.in.(${topicIds45.join(',')}),new_topic_id.in.(${topicIds45.join(',')})`),
]);
assert.ifError(rawSecRes.error);
assert.ifError(qRelRes.error);
assert.ifError(tdRelRes.error);
assert.ifError(redirRes.error);

assert.equal(rawTopics45.filter((t) => t.archived_at === null).length, 36);
assert.equal(actual45.topics.length, 36);
assert.equal(rawSecRes.data.filter((s) => s.archived_at === null).length, 112);
assert.equal(actual45.sections.length, 112);

// 1. Verificar preservação integral de Legislação Aduaneira (31/31) e Infrações 01
assert.equal(aduaneira.topics.length, 5);
assert.equal(aduaneira.sections.length, 31);
const aduaneiraSha = sha256(aduaneira.sections.map(normalizeSectionContent));
assert.equal(aduaneiraSha, '7b594d27bc835dcf5d5033748940f4aaea1a821b3024470e9f7faafba7cff49a');
const inf01 = aduaneira.sections.find((s) => s.section_id === 'infracoes-e-penalidades-aduaneiras-sec-01');
assert.ok(inf01);
assert.equal(inf01.current_revision_id, 'f044634f-858b-434f-9979-ca10f657b66d');

// 2. Verificar preservação integral de Finanças Públicas (7/7) e Ética (20/20)
const acceptedFin = readJson(`${folder}/../../36-financas-publicas/aceite-documental-20261126/matriz-aceite.json`);
assert.equal(financas.topics.length, 1);
assert.equal(financas.sections.length, 7);
for (const row of acceptedFin.sections) {
  const s = financas.sections.find((x) => x.section_id === row.section_id);
  assert.ok(s);
  assert.equal(s.current_revision_id, row.current_revision_id);
  assert.equal(sha256(normalizeSectionContent(s)), row.content_sha256);
}

const acceptedEthics = readJson(`${folder}/../../35-etica-no-servico-publico/aceite-documental-20261125/matriz-aceite.json`);
assert.equal(ethics.sections.length, 20);
for (const row of acceptedEthics.sections) {
  const s = ethics.sections.find((x) => x.section_id === row.section_id);
  assert.ok(s);
  assert.equal(s.current_revision_id, row.current_revision_id);
  assert.equal(sha256(normalizeSectionContent(s)), row.content_sha256);
}

// 3. Verificar estado atual da Disciplina 45 contra snapshot inicial e pacotes publicados
const snap45 = readJson(`${folder}/../../../../45-legislacao-penal-especial.snapshot.json`);
const reg28 = readJson(`${folder}/../registro-leitura-28.json`);
const recApoio = readJson(`${folder}/../reconcile-apoio.json`);

assert.equal(reg28.sections.length, 28);
assert.equal(reg28.pending_sections.length, 84);

// Confirmar que todas as 84 seções pendentes mantêm exatamente o mesmo conteúdo normalizado da fotografia inicial
for (const sid of reg28.pending_sections) {
  const cur = actual45.sections.find((s) => s.section_id === sid);
  const sn = snap45.sections.find((s) => s.section_id === sid);
  assert.ok(cur && sn, `Missing pending section ${sid}`);
  assert.ok(cur.current_revision_id, `Missing revision for ${sid}`);
  assert.equal(sha256(normalizeSectionContent(cur)), sha256(normalizeSectionContent(sn)), `Unexpected change in pending section ${sid}`);
}

// Confirmar que as 28 seções já lidas permanecem com seus current_revision_id ativos
const readSet = new Set(reg28.sections.map((s) => s.section_id));
const readSectionsCurrent = actual45.sections.filter((s) => readSet.has(s.section_id));
assert.equal(readSectionsCurrent.length, 28);
assert.ok(readSectionsCurrent.every((s) => Boolean(s.current_revision_id)));

// 4. Selecionar recorte: Tópico 1 em sort_order (lei-10-826-03-estatuto-do-desarmamento), seções 01–04 (reservando 05–06)
const desarmAll = actual45.sections
  .filter((s) => s.topic_id === 'lei-10-826-03-estatuto-do-desarmamento')
  .sort((a, b) => a.sort_order - b.sort_order);
assert.equal(desarmAll.length, 6);

const selectedIds = [1, 2, 3, 4].map((n) => `lei-10-826-03-estatuto-do-desarmamento-sec-0${n}`);
const selected = desarmAll.filter((s) => selectedIds.includes(s.section_id));
const remainingInTopic = desarmAll.filter((s) => !selectedIds.includes(s.section_id));
assert.equal(selected.length, 4);
assert.equal(remainingInTopic.length, 2);

const countTables = (md) => (md.match(/(?:^|\n)\|[^\n]+\|\n\|[\s:\-|]+\|/g) || []).length;
const countFormulas = (md) => (md.match(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g) || []).length;

const fullDisciplineSha256 = sha256(actual45.sections.map(normalizeSectionContent));

const result = {
  checked_at: new Date().toISOString(),
  date: '2026-12-01',
  mode: 'diagnostico_somente_select',
  database_writes: 0,
  discipline: 'Legislação Penal Especial',
  selected_topic: 'lei-10-826-03-estatuto-do-desarmamento',
  selected_topic_title: 'Lei 10.826/03 – Estatuto do Desarmamento',
  paired_empty_macro_topic: {
    topic_id: 'estatuto-do-desarmamento-lei-10826',
    title: 'Estatuto do Desarmamento (Lei nº 10.826/2003)',
    sort_order: null,
    active_sections: 0,
    question_relations: qRelRes.data.filter((r) => r.topic_id === 'estatuto-do-desarmamento-lei-10826').length,
    discipline_relations: tdRelRes.data.filter((r) => r.topic_id === 'estatuto-do-desarmamento-lei-10826').length,
    redirects: redirRes.data.filter((r) => r.old_topic_id === 'estatuto-do-desarmamento-lei-10826' || r.new_topic_id === 'estatuto-do-desarmamento-lei-10826').length,
    decision_note: 'Decidir sobre preservação como rótulo macro vazio redundante (padrão 07/15) ou arquivamento com redirect apenas após concluir todas as 6 seções do tópico preenchido (após lote 05–06).',
  },
  topic_total_sections: 6,
  selected_count: 4,
  remaining_in_topic_count: 2,
  rationale: 'Pela prioridade documentada em PROGRESSO_GERAL_2026-11-28.md (item 2: após concluir Aduaneira, organizar Penal Especial 84 seções pendentes, Administração Pública e as cinco disciplinas na fila, sempre até cinco seções por lote), a disciplina seguinte é 45 — Legislação Penal Especial. Nela, o primeiro tópico pendente por sort_order (sort_order = 1) é lei-10-826-03-estatuto-do-desarmamento, com 6 seções ativas (acima do limite de 5 seções por lote). As seções 01–04 formam bloco temático coeso cobrindo SINARM vs. SIGMA, registro/aquisição/CRAF/comercialização (sec-01), porte funcional em serviço e fora de serviço (sec-02), autorização de porte para particulares, caçadores de subsistência, CACs e segurança de estrangeiros (sec-03) e abertura dos tipos penais de posse/porte de uso permitido, restrito e equiparados dos arts. 12, 14 e 16 (sec-04). As seções 05 e 06 (demais crimes dos arts. 13, 15, 17 e 18, hediondez no Estatuto, majorantes dos arts. 19, 20 e 21-A, apreensão/perdimento/doação do art. 25 e Banco Nacional de Perfis Balísticos do art. 34-A) ficam reservadas juntas para o lote seguinte, fechando o tópico 6/6.',
  selected_sections: selected.map((s) => ({
    ...s,
    content_sha256: sha256(normalizeSectionContent(s)),
    tables_count: countTables(s.content_markdown),
    formulas_count: countFormulas(s.content_markdown),
    mermaid_security_issue: s.mermaid_mindmap ? getMermaidSecurityIssue(s.mermaid_mindmap) : null,
    has_legacy_mermaid_classes: Boolean(s.mermaid_mindmap && /\bclass\s+/u.test(s.mermaid_mindmap)),
  })),
  remaining_in_topic: remainingInTopic.map((s) => ({
    section_id: s.section_id,
    content_unit_id: s.content_unit_id,
    stable_key: s.stable_key,
    title: s.title,
    sort_order: s.sort_order,
    current_revision_id: s.current_revision_id,
    content_sha256: sha256(normalizeSectionContent(s)),
  })),
  discipline_45_state: {
    active_topics: 36,
    empty_macro_topics: 6,
    active_sections: 112,
    already_read_and_reconciled_sections: 28,
    corrected_distinct_sections_previous_batches: 18,
    cas_operations_previous_batches: 19,
    last_published_manifest_sha256: recApoio.manifest_sha256,
    pending_sections_total: 84,
    pending_sections_equal_to_initial_snapshot_20261118: 84,
    full_discipline_sha256: fullDisciplineSha256,
  },
  relations: {
    question_topic_relations: qRelRes.data.length,
    topic_discipline_relations: tdRelRes.data.length,
    topic_id_redirects: redirRes.data.length,
    relations_sha256: sha256({
      q: qRelRes.data,
      td: tdRelRes.data,
      r: redirRes.data,
    }),
  },
  components: {
    texts: selected.length,
    callouts: selected.reduce((n, s) => n + s.callouts.length, 0),
    maps: selected.filter((s) => Boolean(s.mermaid_mindmap && s.mermaid_mindmap.trim())).length,
    tables: selected.reduce((n, s) => n + countTables(s.content_markdown), 0),
    formulas: selected.reduce((n, s) => n + countFormulas(s.content_markdown), 0),
    quant_charts: selected.reduce((n, s) => n + (s.content_markdown.match(/```quant-chart/g) || []).length, 0),
    flashcards: selected.reduce((n, s) => n + s.flashcards.length, 0),
    mnemonics: selected.reduce((n, s) => n + s.mnemonics.length, 0),
  },
  aduaneira_acceptance_preserved: {
    topics: 5,
    sections: 31,
    infracoes_01_revision_id: inf01.current_revision_id,
    full_discipline_sha256: aduaneiraSha,
    all_31_preserved: true,
  },
  financas_acceptance_preserved: {
    sections: 7,
    all_contents_and_revisions_equal: true,
    acceptance_file_sha256: fileSha256(`${folder}/../../36-financas-publicas/aceite-documental-20261126/matriz-aceite.json`),
  },
  ethics_acceptance_preserved: {
    sections: 20,
    all_contents_and_revisions_equal: true,
    acceptance_file_sha256: fileSha256(`${folder}/../../35-etica-no-servico-publico/aceite-documental-20261125/matriz-aceite.json`),
  },
  untracked_artifacts_note: 'No repositório editorial C:\\PRO\\revisoes-resumos existem pastas não rastreadas históricas de 23/11/2026 para 48-matematica, 49-matematica-financeira, 50-microeconomia e 52-raciocinio-logico contendo rascunhos locais nunca aplicados ao banco (revisões atuais de 48, 49 e 52 no Supabase coincidem com preimagem.json de 23/11) e capturas/imports locais de lotes já publicados (35, 36, 39, 40, 47), além de workflow_onda.py modificado. Na pasta 45-legislacao-penal-especial não há arquivos não rastreados nem propostas pendentes para Estatuto do Desarmamento.',
  current_revisions: actual45.sections.map(({ section_id, topic_id, current_revision_id }) => ({
    section_id,
    topic_id,
    current_revision_id,
  })),
};

fs.writeFileSync(`${folder}/estado-atual.json`, JSON.stringify(result, null, 2) + '\n', { flag: 'wx' });
console.log(
  JSON.stringify({
    ok: true,
    selected: result.selected_sections.map(({ section_id, title, current_revision_id, content_sha256, tables_count, has_legacy_mermaid_classes }) => ({
      section_id,
      title,
      current_revision_id,
      content_sha256,
      tables_count,
      has_legacy_mermaid_classes,
    })),
    remaining_in_topic: result.remaining_in_topic,
    components: result.components,
    full_discipline_sha256: result.discipline_45_state.full_discipline_sha256,
    aduaneira_infracoes_01: result.aduaneira_acceptance_preserved.infracoes_01_revision_id,
  }, null, 2)
);
