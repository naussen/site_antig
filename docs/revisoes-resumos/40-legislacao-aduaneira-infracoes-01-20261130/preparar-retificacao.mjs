import fs from 'node:fs';
import assert from 'node:assert/strict';
import { buildManifest, verifyManifest } from 'file:///C:/PRO/revisoes-resumos/orquestracao-03-54/saneamento-onda-5/manifesto-preparacao-onda5.mjs';
import { normalizeSectionContent, sha256 } from 'file:///C:/PRO/revisoes-resumos/orquestracao-03-54/saneamento-onda-4/manifesto_saneamento_onda4.mjs';

const dir = 'C:/PRO/revisoes-resumos/orquestracao-03-54/saneamento-onda-7/40-legislacao-aduaneira/infracoes-01-20261130';
const read = (n) => JSON.parse(fs.readFileSync(`${dir}/${n}`, 'utf8'));
const save = (n, x) => fs.writeFileSync(`${dir}/${n}`, JSON.stringify(x, null, 2) + '\n', { flag: 'wx' });
const original = read('original.json');
const final = read('proposta-retificacao-v3.json');
const photo = read('fotografia.json');
const priorDelta = read('delta.json');
assert.equal(final.section_id, original.section_id);
assert.equal(photo.globalSha256, sha256(photo.disciplines));
const base = normalizeSectionContent(original);
const after = normalizeSectionContent(final);
const beforeFields = Object.fromEntries(['content_markdown', 'callouts', 'mermaid_mindmap'].map((k) => [k, base[k]]));
const afterFields = Object.fromEntries(Object.keys(beforeFields).map((k) => [k, after[k]]));
const delta = { base_sha256: photo.globalSha256, additions: [], changes: [{ section_id: final.section_id,
  topic_id: final.topic_id, content_unit_id: final.content_unit_id, before: beforeFields, after: afterFields }] };
assert.deepEqual(priorDelta.changes.map((x) => x.section_id), [final.section_id]);
const manifest = buildManifest(photo, delta, { schemaVersion: 'infracoes01-retificacao-v1' });
verifyManifest(photo, delta, manifest, { schemaVersion: 'infracoes01-retificacao-v1' });
save('fotografia-retificacao-v3.json', photo);
save('delta-retificacao-v3.json', delta);
save('manifesto-retificacao-v3.json', manifest);
save('proposta-normalizada-retificacao-v3.json', after);
console.log(JSON.stringify({ section_id: final.section_id, operations: manifest.operations.length,
  manifest_sha256: manifest.manifest_sha256, content_sha256: sha256(after) }));
