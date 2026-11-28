import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { createClient } from 'file:///C:/PRO/site/node_modules/@supabase/supabase-js/dist/index.mjs';
import { fetchState, compareState, buildManifest, verifyManifest } from '../../../saneamento-onda-5/manifesto-preparacao-onda5.mjs';
import { createStore, apply } from '../../../saneamento-onda-5/executar-onda5.mjs';
import { getMermaidSecurityIssue } from 'file:///C:/PRO/worktrees/site-deploy-lint-20261128/src/lib/mermaid/security.mjs';
import { normalizeSectionContent, sha256 } from '../../../saneamento-onda-4/manifesto_saneamento_onda4.mjs';

const folder = import.meta.dirname;
const read = (n) => JSON.parse(fs.readFileSync(`${folder}/${n}`, 'utf8'));
const save = (n, d) => fs.writeFileSync(`${folder}/${n}`, JSON.stringify(d, null, 2) + '\n', { flag: 'wx' });
const fileSha = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');

const allowedFields = new Set(['content_markdown', 'callouts', 'mnemonics', 'mermaid_mindmap']);
const verifyOpts = (p, d, m) => verifyManifest(p, d, m, { allowedFields });

const mode = process.argv[2];
assert.ok(['prepare', 'negative', 'apply', 'reconcile'].includes(mode));

const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
);

const [state, financas, ethics] = await Promise.all([
  fetchState(sb, [{ discipline: 'Legislação Aduaneira' }]),
  fetchState(sb, [{ discipline: 'Finanças Públicas' }]),
  fetchState(sb, [{ discipline: 'Ética no Serviço Público' }]),
]);

assert.equal(state.topics.length, 5);
assert.equal(state.sections.length, 31);

// Preservação integral de Finanças Públicas (7/7)
const acceptedFin = read('../../36-financas-publicas/aceite-documental-20261126/matriz-aceite.json');
assert.equal(financas.topics.length, 1);
assert.equal(financas.sections.length, 7);
for (const r of acceptedFin.sections) {
  const row = financas.sections.find((s) => s.section_id === r.section_id);
  assert.ok(row, `Falta seção em Finanças Públicas: ${r.section_id}`);
  assert.equal(row.current_revision_id, r.current_revision_id);
  assert.equal(sha256(normalizeSectionContent(row)), r.content_sha256);
}

// Preservação integral de Ética no Serviço Público (20/20)
const acceptedEthics = read('../../35-etica-no-servico-publico/aceite-documental-20261125/matriz-aceite.json');
assert.equal(ethics.sections.length, 20);
for (const r of acceptedEthics.sections) {
  const row = ethics.sections.find((s) => s.section_id === r.section_id);
  assert.ok(row, `Falta seção em Ética: ${r.section_id}`);
  assert.equal(row.current_revision_id, r.current_revision_id);
  assert.equal(sha256(normalizeSectionContent(row)), r.content_sha256);
}

// Preservação integral do Tópico 1 publicado (jurisdicao-aduaneira 01–05)
const topic1Checkpoint = read('../jurisdicao-01-05-20261126/checkpoint.json');
for (const rev of topic1Checkpoint.revisions) {
  const row = state.sections.find((s) => s.section_id === rev.section_id);
  assert.ok(row, `Falta seção em Jurisdição Aduaneira: ${rev.section_id}`);
  assert.equal(row.current_revision_id, rev.current_revision_id);
  assert.equal(sha256(normalizeSectionContent(row)), rev.content_sha256);
}

// Preservação integral de Tributos 01–04
const trib0104Checkpoint = read('../tributos-01-04-20261128/checkpoint.json');
for (const rev of trib0104Checkpoint.revisions) {
  const row = state.sections.find((s) => s.section_id === rev.section_id);
  assert.ok(row, `Falta seção em Tributos 01–04: ${rev.section_id}`);
  assert.equal(row.current_revision_id, rev.current_revision_id);
  assert.equal(sha256(normalizeSectionContent(row)), rev.content_sha256);
}

// Preservação integral da seção 05 publicada em tributos-05-06-20261128-v1
const trib0506Checkpoint = read('../tributos-05-06-20261128-v1/checkpoint.json');
const rev05 = trib0506Checkpoint.revisions.find((r) => r.section_id === 'tributos-incidentes-no-comercio-exterior-sec-05');
assert.ok(rev05);
const row05 = state.sections.find((s) => s.section_id === rev05.section_id);
assert.ok(row05);
assert.equal(row05.current_revision_id, '234be1f0-9b22-4c1b-911b-d56587fdcba3');
assert.equal(row05.current_revision_id, rev05.current_revision_id);
assert.equal(sha256(normalizeSectionContent(row05)), rev05.content_sha256);

const topicIds = state.topics.map((t) => t.topic_id);
const bindings = {};
for (const table of ['question_topic_relations', 'topic_discipline_relations']) {
  const r = await sb.from(table).select('*').in('topic_id', topicIds);
  assert.ifError(r.error);
  bindings[table] = r.data;
}
const redir = await sb.from('topic_id_redirects').select('*').or(`old_topic_id.in.(${topicIds.join(',')}),new_topic_id.in.(${topicIds.join(',')})`);
assert.ifError(redir.error);
bindings.topic_id_redirects = redir.data;

if (mode !== 'prepare') {
  const old = read('vinculos-antes.json');
  const norm = (a) => a.map((x) => JSON.stringify(x)).sort();
  for (const k of Object.keys(bindings)) {
    assert.deepEqual(norm(bindings[k]), norm(old[k]));
  }
}

const expectedScopeIds = [
  'tributos-incidentes-no-comercio-exterior-sec-06',
];
const expectedParentRevisionSec06 = 'f0ee64dd-fec2-4a26-b603-cb9458270e11';

if (mode === 'prepare') {
  save('vinculos-antes.json', bindings);
  const prevRec = read('../tributos-05-06-20261128-v1/reconciliacao.json');
  assert.equal(sha256(state.sections.map(normalizeSectionContent)), prevRec.full_discipline_sha256);
  for (const s of state.sections) {
    const prevRev = prevRec.all_31_revisions.find((x) => x.section_id === s.section_id);
    assert.ok(prevRev);
    assert.equal(s.current_revision_id, prevRev.current_revision_id);
  }
  const sec06Before = state.sections.find((s) => s.section_id === 'tributos-incidentes-no-comercio-exterior-sec-06');
  assert.equal(sec06Before.current_revision_id, expectedParentRevisionSec06);
  assert.equal(sec06Before.content_unit_id, 'b660b232-9fcf-4db7-8b95-45f27144a6aa');

  // Provenance check between clean site worktree on origin/main and visual checkout
  const pubRoot = 'C:/PRO/worktrees/site-deploy-lint-20261128';
  const visRoot = 'C:/PRO/worktrees/questoes-experiencia-20261122';
  const provPaths = [
    'src/components/study/markdown-viewer.tsx',
    'src/components/study/callout-block.tsx',
    'src/components/study/mermaid-viewer.tsx',
    'src/components/study/mnemonic-card.tsx',
    'src/lib/mermaid/security.mjs',
    'src/app/globals.css',
  ];
  const provFiles = provPaths.map((rel) => {
    const ps = fileSha(`${pubRoot}/${rel}`);
    const vs = fileSha(`${visRoot}/${rel}`);
    assert.equal(ps, vs, `Divergência de proveniência em ${rel}`);
    return { path: rel, same: true, published_sha256: ps, visual_sha256: vs };
  });
  save('render-proveniencia.json', {
    published_checkout: pubRoot,
    visual_checkout: visRoot,
    files: provFiles,
  });

  const proposed = read('proposta.json');
  assert.deepEqual(proposed.map((s) => s.section_id), expectedScopeIds);

  for (const after of proposed) {
    const before = state.sections.find((s) => s.section_id === after.section_id);
    assert.ok(before);
    for (const k of ['section_id', 'topic_id', 'title', 'sort_order', 'content_unit_id', 'stable_key', 'flashcards', 'mermaid_mindmap', 'mnemonics']) {
      assert.deepEqual(after[k], before[k], `Identidade/campo imutável divergente em ${after.section_id}.${k}`);
    }
    assert.equal(after.callouts.length, before.callouts.length);
    assert.deepEqual(after.callouts[0], before.callouts[0], 'callout[0] não deve ser alterado');
    assert.equal(after.callouts[1].type, before.callouts[1].type);
    assert.equal(after.callouts[1].title, before.callouts[1].title);
    assert.ok(before.current_revision_id === expectedParentRevisionSec06);
    assert.equal(getMermaidSecurityIssue(after.mermaid_mindmap || ''), null);
  }

  const malicious = [
    'flowchart TD\n A-->B\n click A "javascript:alert(1)"',
    '%%{init: {"securityLevel":"loose"}}%%\nflowchart TD\n A-->B',
    'flowchart TD\n A[<script>alert(1)</script>]',
    'flowchart TD\n A-->B\n classDef x fill:#000;',
  ];
  for (const code of malicious) {
    assert.ok(getMermaidSecurityIssue(code));
  }

  const changes = proposed.filter(
    (s) => sha256(normalizeSectionContent(s)) !== sha256(normalizeSectionContent(state.sections.find((x) => x.section_id === s.section_id)))
  );
  assert.deepEqual(changes.map((s) => s.section_id), expectedScopeIds);

  const photo = {
    disciplines: [{ discipline: 'Legislação Aduaneira', ...state }],
    totalTopics: 5,
    totalSections: 31,
  };
  photo.globalSha256 = sha256(photo.disciplines);

  const delta = {
    base_sha256: photo.globalSha256,
    additions: [],
    changes: changes.map((after) => {
      const before = state.sections.find((s) => s.section_id === after.section_id);
      const keys = ['content_markdown', 'callouts', 'mnemonics', 'mermaid_mindmap'].filter(
        (k) => sha256(before[k]) !== sha256(after[k])
      );
      const emptyFor = (k) => (k === 'callouts' || k === 'mnemonics' ? [] : null);
      return {
        section_id: before.section_id,
        topic_id: before.topic_id,
        content_unit_id: before.content_unit_id,
        before: Object.fromEntries(keys.map((k) => [k, before[k] || emptyFor(k)])),
        after: Object.fromEntries(keys.map((k) => [k, after[k] || emptyFor(k)])),
      };
    }),
  };

  const manifest = buildManifest(photo, delta, { allowedFields });
  assert.equal(verifyOpts(photo, delta, manifest), manifest.manifest_sha256);
  assert.equal(manifest.operations.length, 1);

  save('preimagem.json', { capturedAt: new Date().toISOString(), ...state });
  save('fotografia.json', photo);
  save('delta.json', delta);
  save('manifesto.json', manifest);
  save('secoes-revisadas.json', proposed);
  save('render.json', {
    photo: { disciplines: [{ sections: proposed }] },
    delta: { changes: proposed.map((s) => ({ section_id: s.section_id, after: {} })) },
    manifest: { manifest_sha256: sha256(proposed) },
  });

  fs.mkdirSync(`${folder}/import`);
  const topicMeta = state.topics.find((t) => t.topic_id === 'tributos-incidentes-no-comercio-exterior');
  save('import/tributos-incidentes-no-comercio-exterior.json', {
    topic_id: 'tributos-incidentes-no-comercio-exterior',
    topic_title: topicMeta.title,
    discipline: 'Legislação Aduaneira',
    sections: state.sections
      .filter((s) => s.topic_id === 'tributos-incidentes-no-comercio-exterior')
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((s) => proposed.find((p) => p.section_id === s.section_id) || s)
      .map(normalizeSectionContent),
  });

  const calloutsChanged = proposed.reduce((acc, after) => {
    const before = state.sections.find((s) => s.section_id === after.section_id);
    return acc + after.callouts.filter((c, i) => sha256(c) !== sha256(before.callouts[i])).length;
  }, 0);
  assert.equal(calloutsChanged, 1);

  save('preparacao.json', {
    at: new Date().toISOString(),
    topic_id: 'tributos-incidentes-no-comercio-exterior',
    scope_section_ids: expectedScopeIds,
    reviewed_sections: 1,
    changed_sections: 1,
    unchanged_reviewed_sections: 0,
    callouts_reviewed: 2,
    callouts_changed: calloutsChanged,
    maps_reviewed: 0,
    maps_changed: 0,
    tables_reviewed: 1,
    tables_changed: 0,
    formulas_reviewed: 5,
    formulas_changed: 0,
    mnemonics_reviewed: 0,
    mnemonics_changed: 0,
    maliciousRejected: malicious.length,
    preserved_sections_outside_scope: 30,
    topic1_jurisdicao_5_preserved: true,
    topic2_prior_01_05_preserved: true,
    other_3_topics_20_preserved: true,
    financas_7_preserved: true,
    ethics_20_preserved: true,
    concurrency: 'createStore.cas + apply de executar-onda5.mjs; operação CAS atômica única na seção 06 exigindo current_revision_id f0ee64dd-fec2-4a26-b603-cb9458270e11, com diário sincronizado e reconciliação integral de 31 seções',
    manifest_sha256: manifest.manifest_sha256,
    after_sha256: sha256(proposed),
  });

  console.log(JSON.stringify({ ok: true, mode: 'prepare', changed_sections: 1, callouts_changed: calloutsChanged, manifest_sha256: manifest.manifest_sha256 }));
} else {
  const photo = read('fotografia.json');
  const delta = read('delta.json');
  const manifest = read('manifesto.json');
  assert.equal(verifyOpts(photo, delta, manifest), manifest.manifest_sha256);
  const store = createStore(sb, photo);

  if (mode === 'negative') {
    const current = state.sections.find((s) => s.section_id === manifest.operations[0].op_id);
    assert.equal(current.current_revision_id, expectedParentRevisionSec06);
    const result = await store.cas({ ...current, current_revision_id: '00000000-0000-0000-0000-000000000000' }, manifest.operations[0].after);
    assert.equal(result, null);
    const fresh = await store.snapshot();
    assert.deepEqual(fresh, state);
    save('concorrencia-negativo.json', {
      at: new Date().toISOString(),
      tested_section_id: current.section_id,
      expected_revision_id_preserved: expectedParentRevisionSec06,
      rows_affected: 0,
      all_31_contents_and_revisions_preserved: true,
    });
    console.log('CAS negativo com current_revision_id inválido rejeitado: 0 linhas afetadas.');
  } else if (mode === 'apply') {
    const rv = read('render-visual.json');
    assert.ok(rv.checks.length === 6 && rv.checks.every((c) => c.ok));
    assert.equal(rv.manifest_sha256, sha256(read('secoes-revisadas.json')));
    assert.equal(read('concorrencia-negativo.json').rows_affected, 0);
    const dryBuf = fs.readFileSync(`${folder}/dry-run.txt`);
    const dryTxt = (dryBuf[0] === 0xff && dryBuf[1] === 0xfe) ? dryBuf.toString('utf16le') : dryBuf.toString('utf8');
    assert.ok(dryTxt.includes('Simulação concluída sem escritas'));

    const preflight = compareState(photo, manifest, state);
    assert.ok(preflight.ok, JSON.stringify(preflight));
    for (const old of photo.disciplines[0].sections) {
      assert.equal(state.sections.find((s) => s.section_id === old.section_id).current_revision_id, old.current_revision_id);
    }
    assert.equal(
      state.sections.find((s) => s.section_id === 'tributos-incidentes-no-comercio-exterior-sec-06').current_revision_id,
      expectedParentRevisionSec06
    );
    save('preflight-final.json', { at: new Date().toISOString(), ...preflight, revision_ids_preserved: 31 });

    const fd = fs.openSync(`${folder}/aplicacao.jsonl`, 'wx');
    const log = (entry) => {
      fs.writeSync(fd, JSON.stringify({ at: new Date().toISOString(), ...entry }) + '\n');
      fs.fsyncSync(fd);
    };
    let result;
    try {
      log({ event: 'start', mode: 'apply', manifest_sha256: manifest.manifest_sha256 });
      result = await apply({ photo, delta, manifest, store, log, expectedSha: manifest.manifest_sha256, verify: verifyOpts });
      log({ event: 'finish', ...result });
    } finally {
      fs.closeSync(fd);
    }
    save('aplicacao-recibo.json', result);
    assert.equal(result.status, 'completed');
    console.log(JSON.stringify(result));
  } else {
    const check = compareState(photo, manifest, state, 'saneado');
    assert.ok(check.ok, JSON.stringify(check));
    const changedIds = manifest.operations.map((op) => op.op_id);
    assert.deepEqual(changedIds, expectedScopeIds);
    const untouched = photo.disciplines[0].sections.filter((s) => !changedIds.includes(s.section_id));
    assert.equal(untouched.length, 30);
    for (const old of untouched) {
      assert.equal(state.sections.find((s) => s.section_id === old.section_id).current_revision_id, old.current_revision_id);
    }
    const updatedRows = state.sections.filter((s) => changedIds.includes(s.section_id));
    assert.equal(updatedRows.length, 1);
    assert.notEqual(updatedRows[0].current_revision_id, expectedParentRevisionSec06);

    const fullTopic2 = state.sections
      .filter((s) => s.topic_id === 'tributos-incidentes-no-comercio-exterior')
      .sort((a, b) => a.sort_order - b.sort_order);
    assert.equal(fullTopic2.length, 6);

    save('vinculos-depois.json', bindings);
    save('reconciliacao.json', {
      at: new Date().toISOString(),
      ...check,
      topic1Jurisdicao5Preserved: true,
      topic2Prior0105Preserved: true,
      topic2Complete6Sections: true,
      other3Topics20Preserved: true,
      financas7Preserved: true,
      ethics20Preserved: true,
      bindingsPreserved: true,
      preserved_outside_scope_revision_ids: 30,
      previous_sec06_revision_id: expectedParentRevisionSec06,
      updated_section_revisions: updatedRows.map(({ section_id, current_revision_id, content_unit_id }) => ({
        section_id,
        content_unit_id,
        previous_revision_id: expectedParentRevisionSec06,
        current_revision_id,
        content_sha256: sha256(normalizeSectionContent(state.sections.find((x) => x.section_id === section_id))),
      })),
      all_31_revisions: state.sections.map(({ section_id, topic_id, current_revision_id }) => ({
        section_id,
        topic_id,
        current_revision_id,
      })),
      after_tributos_06_complemento_sha256: sha256(updatedRows.map(normalizeSectionContent)),
      after_topic2_complete_sha256: sha256(fullTopic2.map(normalizeSectionContent)),
      full_discipline_sha256: sha256(state.sections.map(normalizeSectionContent)),
    });
    console.log(JSON.stringify({ ok: check.ok, updated: updatedRows.length, preserved_outside_scope: untouched.length, new_rev: updatedRows[0].current_revision_id }));
  }
}
