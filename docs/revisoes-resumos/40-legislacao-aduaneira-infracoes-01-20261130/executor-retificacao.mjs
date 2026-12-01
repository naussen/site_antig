import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createClient } from 'file:///C:/PRO/site/node_modules/@supabase/supabase-js/dist/index.mjs';
import { fetchState, compareState, verifyManifest } from 'file:///C:/PRO/revisoes-resumos/orquestracao-03-54/saneamento-onda-5/manifesto-preparacao-onda5.mjs';
import { createStore, apply } from 'file:///C:/PRO/revisoes-resumos/orquestracao-03-54/saneamento-onda-5/executar-onda5.mjs';
import { normalizeSectionContent, sha256 } from 'file:///C:/PRO/revisoes-resumos/orquestracao-03-54/saneamento-onda-4/manifesto_saneamento_onda4.mjs';

const out = 'C:/PRO/revisoes-resumos/orquestracao-03-54/saneamento-onda-7/40-legislacao-aduaneira/infracoes-01-20261130';
const read = (n) => JSON.parse(fs.readFileSync(`${out}/${n}`, 'utf8'));
const save = (n, x) => fs.writeFileSync(`${out}/${n}`, JSON.stringify(x, null, 2) + '\n', { flag: 'wx' });
const targetId = 'infracoes-e-penalidades-aduaneiras-sec-01';
const mode = process.argv[2];
assert.ok(['dryrun', 'negative', 'apply', 'reconcile'].includes(mode));
const photo = read('fotografia-retificacao-v3.json');
const delta = read('delta-retificacao-v3.json');
const manifest = read('manifesto-retificacao-v3.json');
const proposal = read('proposta-retificacao-v3.json');
const valid = (p, d, m) => verifyManifest(p, d, m, { schemaVersion: 'infracoes01-retificacao-v1' });
assert.equal(valid(photo, delta, manifest), manifest.manifest_sha256);

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
const [state, finances, ethics] = await Promise.all([
  fetchState(sb, [{ discipline: 'Legislação Aduaneira' }]),
  fetchState(sb, [{ discipline: 'Finanças Públicas' }]),
  fetchState(sb, [{ discipline: 'Ética no Serviço Público' }]),
]);
assert.equal(state.sections.length, 31); assert.equal(state.topics.length, 5);
assert.equal(finances.sections.length, 7); assert.equal(ethics.sections.length, 20);
const target = state.sections.find((s) => s.section_id === targetId); assert.ok(target);
const appliedReceipt = mode === 'reconcile' ? read('aplicacao-recibo-retificacao-v3.json') : null;
if (mode === 'reconcile') {
  assert.equal(appliedReceipt.status, 'completed');
  assert.equal(target.current_revision_id, appliedReceipt.steps.find((s) => s.op_id === targetId).revision_after);
  assert.ok(compareState(photo, manifest, state, 'saneado').ok);
} else {
  assert.equal(target.current_revision_id, photo.disciplines[0].sections.find((s) => s.section_id === targetId).current_revision_id);
}
assert.equal(proposal.section_id, targetId);
assert.equal(read('original.json').section_id, targetId);
const topicIds = state.topics.map((x) => x.topic_id); const bindings = {};
for (const table of ['question_topic_relations', 'topic_discipline_relations']) {
  const r = await sb.from(table).select('*').in('topic_id', topicIds); assert.ifError(r.error); bindings[table] = r.data;
}
const redirects = await sb.from('topic_id_redirects').select('*').or(`old_topic_id.in.(${topicIds.join(',')}),new_topic_id.in.(${topicIds.join(',')})`);
assert.ifError(redirects.error); bindings.topic_id_redirects = redirects.data;
const sort = (o) => Object.fromEntries(Object.entries(o).map(([k, a]) => [k, a.map((x) => JSON.stringify(x)).sort()]));
assert.deepEqual(sort(bindings), sort(read('vinculos-antes.json')));
assert.ok(compareState(photo, manifest, state, mode === 'reconcile' ? 'saneado' : 'preimagem').ok);
const store = createStore(sb, photo);

if (mode === 'dryrun') {
  const before = state.sections.map((s) => [s.section_id, s.current_revision_id, sha256(normalizeSectionContent(s))]);
  const current = await store.snapshot();
  assert.deepEqual(current.sections.map((s) => [s.section_id, s.current_revision_id, sha256(normalizeSectionContent(s))]), before);
  save('dry-run-retificacao-v3.json', { at: new Date().toISOString(), manifest_sha256: manifest.manifest_sha256,
    comparison: compareState(photo, manifest, current), writes: 0, rows_to_write: 1, completed_without_writes: true });
  console.log('Dry-run aprovado; zero escritas.');
} else if (mode === 'negative') {
  const bad = { ...target, current_revision_id: '00000000-0000-0000-0000-000000000000' };
  assert.equal(await store.cas(bad, manifest.operations[0].after), null);
  assert.deepEqual(await store.snapshot(), state);
  save('concorrencia-negativo-retificacao-v3.json', { at: new Date().toISOString(), section_id: targetId,
    invalid_revision: bad.current_revision_id, rows_affected: 0, snapshot_unchanged: true });
  console.log('CAS negativo rejeitado; zero linhas afetadas.');
} else if (mode === 'apply') {
  assert.equal(read('dry-run-retificacao-v3.json').writes, 0);
  assert.equal(read('concorrencia-negativo-retificacao-v3.json').rows_affected, 0);
  const latest = await store.snapshot(); assert.ok(compareState(photo, manifest, latest).ok);
  const logPath = `${out}/aplicacao-retificacao-v3.jsonl`;
  const fd = fs.openSync(logPath, 'wx');
  const log = (event) => { fs.writeSync(fd, JSON.stringify({ at: new Date().toISOString(), ...event }) + '\n'); fs.fsyncSync(fd); };
  let result;
  try { log({ event: 'start', manifest_sha256: manifest.manifest_sha256 });
    result = await apply({ photo, delta, manifest, store, log, expectedSha: manifest.manifest_sha256, verify: valid });
    log({ event: 'finish', ...result });
  } finally { fs.closeSync(fd); }
  save('aplicacao-recibo-retificacao-v3.json', result);
  assert.equal(result.status, 'completed'); console.log(JSON.stringify(result));
} else {
  assert.equal(read('aplicacao-recibo-retificacao-v3.json').status, 'completed');
  const after = await store.snapshot(); const updated = after.sections.find((s) => s.section_id === targetId);
  assert.equal(updated.current_revision_id, appliedReceipt.steps.find((s) => s.op_id === targetId).revision_after);
  assert.deepEqual(normalizeSectionContent(updated), read('proposta-normalizada-retificacao-v3.json'));
  const untouched = after.sections.filter((s) => s.section_id !== targetId);
  assert.deepEqual(untouched.map((s) => [s.section_id, s.current_revision_id, sha256(normalizeSectionContent(s))]),
    photo.disciplines[0].sections.filter((s) => s.section_id !== targetId).map((s) => [s.section_id, s.current_revision_id, sha256(normalizeSectionContent(s))]));
  assert.deepEqual(sort(bindings), sort(read('vinculos-antes.json')));
  const preimage = read('preimagem-financas-etica.json');
  const financeBefore = preimage.financas.sections;
  const ethicsBefore = preimage.ethics.sections;
  assert.deepEqual(finances.sections.map((s) => [s.section_id, s.current_revision_id, sha256(normalizeSectionContent(s))]),
    financeBefore.map((s) => [s.section_id, s.current_revision_id, sha256(normalizeSectionContent(s))]));
  assert.deepEqual(ethics.sections.map((s) => [s.section_id, s.current_revision_id, sha256(normalizeSectionContent(s))]),
    ethicsBefore.map((s) => [s.section_id, s.current_revision_id, sha256(normalizeSectionContent(s))]));
  save('reconciliacao-retificacao-v3.json', { at: new Date().toISOString(), target: { section_id: targetId,
    previous_revision_id: target.current_revision_id, current_revision_id: updated.current_revision_id,
    content_sha256: sha256(normalizeSectionContent(updated)) }, sections: after.sections.length, topics: after.topics.length,
    outside_scope_preserved: untouched.length === 30, bindings_preserved: true, finances_sections: finances.sections.length,
    ethics_sections: ethics.sections.length, application_deploy: 'not performed; database content publication only' });
  console.log('Reconciliação aprovada: alvo, revisões, vínculos e escopo preservados.');
}
