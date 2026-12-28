"""Inventário documental T01. Somente arquivos locais; sem rede ou credenciais.

Executar da raiz de site-main: python docs/controle/2026-12-28-execucao-lancamento/resultados/T01-gerar.py
Os caminhos externos são evidências preexistentes na estação, não dependências da aplicação.
"""
import csv
import hashlib
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import quote

SITE = Path(__file__).resolve().parents[4]
OUT = Path(__file__).resolve().parent
LEGIS = Path('Z:/PRO/legis')
QROOT = Path('Z:/PRO/questoes')
CORTE = '2026-12-28'
sources = {}
issues = []


def digest(value):
    return 'sha256:' + hashlib.sha256(value).hexdigest()


def canonical(value):
    return digest(json.dumps(value, ensure_ascii=False, sort_keys=True,
                             separators=(',', ':')).encode('utf-8'))


def read(path):
    path = Path(path)
    raw = path.read_bytes()
    sources[path.as_posix()] = {'fonte': path.as_posix(), 'sha256_bytes': digest(raw),
                               'bytes': len(raw)}
    return json.loads(raw.decode('utf-8-sig'))


def evidence(path):
    path = Path(path)
    raw = path.read_bytes()
    sources[path.as_posix()] = {'fonte': path.as_posix(), 'sha256_bytes': digest(raw),
                               'bytes': len(raw)}
    return path.as_posix()


def write_csv(name, rows, fields):
    with (OUT / name).open('w', encoding='utf-8-sig', newline='') as file:
        writer = csv.DictWriter(file, fieldnames=fields, extrasaction='raise')
        writer.writeheader()
        writer.writerows(rows)


def problem(kind, module, identifier, detail, source=''):
    issues.append(dict(tipo=kind, modulo=module, id_estavel=identifier,
                       detalhe=detail, fonte=source))


rows = []
variants = []
topic_observations = defaultdict(list)
baseline = Counter()
baseline_sections = 0

# Extratos históricos completos por disciplina, sem dados de alunos.
snapshots = sorted(Path('Z:/PRO/revisoes-resumos').glob('*.snapshot.json'))
assert len(snapshots) == 54
observation_paths = snapshots + sorted((SITE / 'docs/revisoes-resumos').rglob('preimagem.json'))
observation_paths += sorted((SITE / 'docs/revisoes-resumos').rglob('conferencia-atual.json'))
for path in observation_paths:
    obj = read(path)
    topics = obj.get('topics')
    sections = obj.get('sections')
    date = obj.get('capturedAt') or obj.get('checked_at')
    if not isinstance(topics, list) or not isinstance(sections, list) or not date:
        continue
    by_topic = defaultdict(list)
    ids = {topic['topic_id'] for topic in topics}
    for section in sections:
        by_topic[section['topic_id']].append(section)
        if section['topic_id'] not in ids:
            problem('secao_sem_topico_no_extrato', 'Resumos', section['section_id'],
                    section['topic_id'], path.as_posix())
    if path in snapshots:
        baseline.update({obj.get('discipline', path.stem): len(topics)})
        baseline_sections += len(sections)
    for topic in topics:
        identifier = topic['topic_id']
        material = sorted(by_topic[identifier], key=lambda s: (s.get('sort_order') or 0, s['section_id']))
        # Não confundir uma lista de contagens com um extrato de conteúdo.
        if material and not all('content_markdown' in section for section in material):
            continue
        topic_observations[identifier].append((str(date), path, topic, material))

payloads = defaultdict(list)
for path in sorted((SITE / 'docs/revisoes-resumos').rglob('*.json')):
    obj = read(path)
    if not isinstance(obj, dict) or not obj.get('topic_id') or not isinstance(obj.get('sections'), list):
        continue
    if not obj.get('topic_title'):
        continue
    identifier = obj['topic_id']
    payloads[identifier].append((path, obj))

for identifier in sorted(set(topic_observations) | set(payloads)):
    observations = sorted(topic_observations[identifier], key=lambda value: (value[0], value[1].as_posix()))
    if observations:
        date, path, topic, sections = observations[-1]
        content = {'topic': topic, 'sections': sections}
        title = topic['title']
        discipline = topic.get('discipline', '')
        archive = topic.get('archived_at')
        state = 'fora da oferta' if archive or not sections else 'publicado pendente'
        publication = path.as_posix() + '#topic_id=' + identifier
        scope = 'hash da projeção do extrato histórico; não prova versão atual'
        origin = 'extrato histórico'
    else:
        path, obj = payloads[identifier][0]
        sections = obj['sections']
        content = obj
        title, discipline = obj['topic_title'], obj.get('discipline', '')
        date, archive = '', None
        state, publication = 'somente local', ''
        scope, origin = 'hash do pacote local; publicação não demonstrada', 'pacote local'
    if not sections:
        problem('topico_sem_secoes_no_corte', 'Resumos', identifier,
                'Extrato histórico vazio; não afirma vazio em 28/12.', path.as_posix())
    if not title.strip():
        problem('titulo_vazio', 'Resumos', identifier, '', path.as_posix())
    for section in sections:
        if not str(section.get('content_markdown') or '').strip():
            problem('secao_sem_texto', 'Resumos', identifier,
                    section.get('section_id', ''), path.as_posix())
    row = dict(modulo='Resumos', id_estavel=identifier, id_banco='', disciplina=discipline,
               titulo=title, versao_hash=canonical(content), escopo_hash=scope,
               fonte=path.as_posix(), fonte_original='', data_corte=date,
               conferido_em=CORTE, leitor='https://proconcursos.com.br/resumos/' + quote(identifier),
               evidencia_publicacao=publication, estado_catalogo=state,
               estado_editorial='aceite por versão atual pendente; ver T02',
               origem=origin, unidades=len(sections), prova_atual='ausente',
               lacunas='R1;R2', oferta_liberada='não')
    rows.append(row)
    prefix = next((p.name[:2] for p in snapshots if p.as_posix() == path.as_posix()), '')
    historical_controls = {
        '04': ('2026-12-06-auditoria-administracao-publica', '06/12: 15 tópicos e 43 seções; publicação e leitura posteriores registradas'),
        '13': ('2026-12-06-auditoria-contabilidade-publica', '06/12: cinco tópicos vazios; 30 seções preparadas, importação bloqueada'),
        '45': ('2026-12-06-auditoria-penal-especial', '06/12: 30 tópicos preenchidos, 112 seções e seis cadastros paralelos; publicação reconferida'),
    }
    if prefix in historical_controls:
        control, note = historical_controls[prefix]
        row['estado_editorial'] = note + '; versão atual ainda sem prova'
        row['evidencia_publicacao'] += '; ' + (SITE / 'docs/controle' / control / 'CONTROLE.md').as_posix()
    for source_path, obj in payloads[identifier]:
        variants.append(dict(modulo='Resumos', id_estavel=identifier,
                             fonte=source_path.as_posix(), versao_hash=canonical(obj),
                             unidades=len(obj['sections']),
                             evidencia='pacote local; não substitui o extrato histórico'))
    # A coexistência de cópias é uma ocorrência documental, não duplicidade no banco.
    for date2, path2, topic2, sections2 in observations:
        if len(observations) > 1:
            variants.append(dict(modulo='Resumos', id_estavel=identifier,
                                 fonte=path2.as_posix(),
                                 versao_hash=canonical({'topic': topic2, 'sections': sections2}),
                                 unidades=len(sections2), evidencia='extrato histórico ' + date2))

topic_ids = {row['id_estavel'] for row in rows}
parallel = {
    'abuso-de-autoridade-lei-13869': 'lei-13-869-19-crimes-de-abuso-de-autoridade',
    'crimes-hediondos-lei-8072': 'lei-8-072-90-crimes-hediondos',
    'estatuto-do-desarmamento-lei-10826': 'lei-10-826-03-estatuto-do-desarmamento',
    'lei-de-drogas-lei-11343': 'lei-11-343-06-lei-de-drogas',
    'organizacoes-criminosas-lei-12850': 'lei-12-850-13-lei-das-organizacoes-criminosas',
    'tortura-lei-9455': 'lei-9-455-97-antitortura',
}
for alias, target in parallel.items():
    assert alias in topic_ids and target in topic_ids
    problem('cadastro_paralelo_documentado', 'Resumos', alias, 'conteúdo no canônico ' + target,
            (SITE / 'docs/controle/2026-12-06-auditoria-penal-especial/CONTROLE.md').as_posix())

# Metadados de lotes: permitem enriquecer o extrato de outubro sem inventar UUID.
qmetadata = {}
batch_dirs = [SITE / 'content/questions/batches', SITE / 'content/questions/samples']
batch_dirs += [QROOT / 'scratch' / name / 'batches' for name in
               ['candidate_batches', 'extended_candidate_batches', 'fase3_candidate_batches', 'fase4_candidate_batches']]
for directory in batch_dirs:
    for path in sorted(directory.glob('*.json')):
        obj = read(path)
        if not isinstance(obj, dict):
            continue
        for question in obj.get('questions', []):
            identifier = question.get('external_id')
            if identifier:
                qmetadata[identifier] = (question, obj.get('discipline', {}), path)

old_path = QROOT / 'scratch/catalog-live-pos-importacao-final.local.json'
old = read(old_path)
pilot_path = QROOT / 'data/export_piloto_v1/piloto_ancoras_v2_ATUALIZADO.json'
pilot = read(pilot_path)
backup_path = QROOT / 'data/comentarios_v2/backup_publicacao_piloto_pre_apply.json'
backup = read(backup_path)
receipt_path = QROOT / 'relatorios/publicacao_piloto_recibo.json'
receipt = read(receipt_path)
selected = {item['external_id']: item for item in backup['items']}
assert len(selected) == receipt['publicadas_questions'] == 1025
assert receipt['pos_verificacao']['published_count_matches_expected'] is True
assert receipt['pos_verificacao']['extra_published_count'] == 0
assert receipt['pos_verificacao']['missing_published_count'] == 0
assert len(old['questions']) == 1349
assert len(pilot['questions']) == 1228
assert set(selected) <= {question['external_id'] for question in pilot['questions']}
qitems = {}
qtext = {}


def add_question(question, path, origin, date, state, publication='', discipline='', dbid='', hash_scope=''):
    identifier = question['external_id']
    if identifier in qitems:
        problem('id_repetido_entre_conjuntos', 'Questões', identifier,
                'Coexistência de fontes; conferir antes de deduplicar.', path.as_posix())
        return
    metadata = question.get('source_metadata') or {}
    title = ' · '.join(str(value) for value in [question.get('institution'), question.get('exam_year'),
                          question.get('position_name')] if value)
    title = (title + ' — ' if title else '') + 'Questão ' + str(metadata.get('numero') or identifier.rsplit(':', 1)[-1])
    discipline = discipline or question.get('discipline_name') or question.get('discipline_slug') or question.get('subject') or 'não informada no extrato'
    text = question.get('statement_markdown') or ''
    content_hash = question.get('source_content_hash') or canonical(question)
    qtext[identifier] = digest(re.sub(r'\s+', ' ', text).strip().casefold().encode()) if text else ''
    qitems[identifier] = dict(modulo='Questões', id_estavel=identifier, id_banco=dbid,
              disciplina=discipline, titulo=title, versao_hash=content_hash,
              escopo_hash=hash_scope or 'hash da fonte ou projeção local; não inclui comentário publicado atual',
              fonte=path.as_posix(), fonte_original=question.get('source_reference') or '',
              data_corte=date, conferido_em=CORTE,
              leitor='https://proconcursos.com.br/resumos/dashboard/questoes?id=' + quote(identifier, safe=''),
              evidencia_publicacao=publication, estado_catalogo=state,
              estado_editorial='conferir situação, comentário, gabarito e direitos na T03',
              origem=origin, unidades=1, prova_atual='ausente', lacunas='Q1;Q2', oferta_liberada='não')
    if not text.strip():
        problem('enunciado_vazio_na_fonte', 'Questões', identifier, origin, path.as_posix())
    for topic in question.get('topics') or []:
        destination = topic.get('topic_id') if isinstance(topic, dict) else topic
        if destination and destination not in topic_ids:
            problem('vinculo_sem_destino_no_inventario', 'Questões', identifier,
                    str(destination) + '; não prova ausência no banco atual', path.as_posix())


for question in old['questions']:
    identifier = question['external_id']
    enriched, discipline, path = qmetadata.get(identifier, (question, {}, old_path))
    add_question(enriched, path, 'publicação histórica outubro', old['captured_at'],
                 'publicado pendente', old_path.as_posix() + '#external_id=' + identifier,
                 discipline.get('name', ''), hash_scope='hash do lote local associado; se indisponível, projeção do extrato de outubro')

for question in pilot['questions']:
    identifier = question['external_id']
    item = selected.get(identifier)
    add_question(question, pilot_path, 'piloto dezembro', receipt['executado_em_utc'],
                 'publicado pendente' if item else 'fora da oferta',
                 receipt_path.as_posix() + '; ' + backup_path.as_posix() + '#external_id=' + identifier if item else '',
                 item['discipline_slug'] if item else '', item['question_id'] if item else '')
    if not item:
        qitems[identifier]['estado_editorial'] = 'fora da seleção publicada: motivo individual requer extrato; 203 retidas no recibo'
        qitems[identifier]['origem'] = 'piloto dezembro retido'

local_count = 0
for path in sorted((QROOT / 'output_novas_2-12').glob('*.json')):
    obj = read(path)
    if obj.get('schema_version') != 'pro-questions/extracted-pdf/v1':
        continue
    for question in obj.get('questions', []):
        local_count += 1
        add_question(question, path, 'extração dezembro sem envio', '', 'somente local')
rows.extend(qitems.values())
assert local_count == 1060
assert len(qitems) == 3637

duplicate_groups = []
for hash_value, ids in sorted((key, values) for key, values in
                              ((key, [identifier for identifier, value in qtext.items() if value == key])
                               for key in set(qtext.values())) if key and len(values) > 1):
    problem('enunciado_igual_ids_distintos', 'Questões', ';'.join(sorted(ids)),
            hash_value + '; candidato a duplicação entre acervos, não prova duplicado ativo')
    duplicate_groups.append(ids)

# Legis: todos os 106 pacotes correntes do corte arquivado, sem material pessoal.
audit = LEGIS / 'docs/controle/auditoria-publicadas/2026-12-06'
f4_path = audit / 'F4-MANIFESTO-CANONICO.json'
f4 = read(f4_path)
g4_path = audit / 'G4-MANIFESTO-PROCEDENCIA.json'
g4 = read(g4_path)
g4_index = {norm['slug']: norm for norm in g4['normas']}
legal_fragments = 0
for norm in f4['normas']:
    path = LEGIS / norm['caminho']
    obj = read(path)
    assert sources[path.as_posix()]['sha256_bytes'] == norm['arquivo_sha256'], path
    assert obj['law']['law_id'] == norm['law_id']
    assert obj['version']['law_version_id'] == norm['version_id']
    assert obj['version']['canonical_content_hash'] == norm['canonical_content_hash']
    fragments = obj['fragments']
    assert len(fragments) == norm['fragments']
    legal_fragments += len(fragments)
    ids = [fragment['fragment_id'] for fragment in fragments]
    stable = [fragment['stable_key'] for fragment in fragments]
    for key, count in Counter(ids).items():
        if count > 1:
            problem('fragment_id_duplicado', 'Legis', norm['slug'], key, path.as_posix())
    for key, count in Counter(stable).items():
        if count > 1:
            problem('stable_key_duplicada', 'Legis', norm['slug'], key, path.as_posix())
    id_set = set(ids)
    for fragment in fragments:
        if fragment.get('parent_id') and fragment['parent_id'] not in id_set:
            problem('fragmento_sem_pai', 'Legis', norm['slug'], fragment['fragment_id'], path.as_posix())
    proc = g4_index[norm['slug']]
    rows.append(dict(modulo='Legis', id_estavel=norm['slug'], id_banco=norm['law_id'],
         disciplina='não informada no extrato; tipo=' + str(obj['law'].get('law_type', 'não informado')),
         titulo=obj['law']['name'], versao_hash=norm['canonical_content_hash'],
         escopo_hash='hash canônico da versão ' + norm['version_id'] + ' no corte F3/F4',
         fonte=path.as_posix(), fonte_original=norm['source_url'],
         data_corte=f4['corte']['conferido_em_utc'], conferido_em=CORTE,
         leitor='https://proconcursos.com.br/legis/' + quote(norm['slug']) + '/integral',
         evidencia_publicacao=f4_path.as_posix() + '#version_id=' + norm['version_id'],
         estado_catalogo='fora da oferta',
         estado_editorial='publicada no corte; sem aceite integral G/J; origem=' + proc['envelope']['classe'],
         origem='publicação histórica F3/F4; G4 de 26/12', unidades=len(fragments),
         prova_atual='ausente', lacunas='L1;L2;L3', oferta_liberada='não'))
assert legal_fragments == 98329

# Recibos e relatórios complementares indexados por hash, sem copiar conteúdo privado.
for path in (SITE / 'docs/revisoes-resumos').rglob('*recibo.*'):
    if path.is_file():
        evidence(path)
for name in ['2026-12-06-auditoria-penal-especial', '2026-12-06-auditoria-administracao-publica',
             '2026-12-06-auditoria-contabilidade-publica']:
    evidence(SITE / 'docs/controle' / name / 'CONTROLE.md')
evidence(audit / 'G3-INTEGRACAO-DEPLOY.md')
evidence(Path('C:/PRO/revisao-legis-2026-12-27/RELATORIO-CONSOLIDADO-G-J.md'))
evidence(SITE / 'docs/RELATORIO_FINAL_IMPORTACAO_QUESTOES_PDF_2026-10-25.md')
evidence(QROOT / 'output_novas_2-12/RELATORIO.md')
evidence(SITE / 'src/app/dashboard/questoes/page.tsx')

rows.sort(key=lambda row: (row['modulo'], row['id_estavel']))
for index, row in enumerate(rows, 1):
    row['linha_catalogo'] = f'T01-{index:05d}'
assert len({(row['modulo'], row['id_estavel']) for row in rows}) == len(rows)
assert all(row['oferta_liberada'] == 'não' for row in rows)
fields = ['linha_catalogo', 'modulo', 'id_estavel', 'id_banco', 'disciplina', 'titulo',
          'versao_hash', 'escopo_hash', 'fonte', 'fonte_original', 'data_corte', 'conferido_em',
          'leitor', 'evidencia_publicacao', 'estado_catalogo', 'estado_editorial', 'origem',
          'unidades', 'prova_atual', 'lacunas', 'oferta_liberada']
write_csv('T01-CATALOGO.csv', rows, fields)
write_csv('T01-VERSOES-LOCAIS.csv', variants,
          ['modulo', 'id_estavel', 'fonte', 'versao_hash', 'unidades', 'evidencia'])
write_csv('T01-ANOMALIAS.csv', issues, ['tipo', 'modulo', 'id_estavel', 'detalhe', 'fonte'])
write_csv('T01-FONTES.csv', sorted(sources.values(), key=lambda row: row['fonte']),
          ['fonte', 'sha256_bytes', 'bytes'])
groups = defaultdict(list)
for row in rows:
    groups[row['modulo']].append(row)
totals = []
for module, items in sorted(groups.items()):
    counts = Counter(row['estado_catalogo'] for row in items)
    totals.append(dict(modulo=module, itens=len(items), publicado_conferido=counts['publicado conferido'],
                       publicado_pendente=counts['publicado pendente'], somente_local=counts['somente local'],
                       fora_da_oferta=counts['fora da oferta'], sem_prova_atual=len(items),
                       primeira_linha=items[0]['linha_catalogo'], ultima_linha=items[-1]['linha_catalogo']))
write_csv('T01-TOTAIS.csv', totals, list(totals[0]))
by_discipline = Counter((row['modulo'], row['origem'], row['disciplina'], row['estado_catalogo']) for row in rows)
write_csv('T01-DISCIPLINAS.csv', [dict(modulo=key[0], origem=key[1], disciplina=key[2],
           estado_catalogo=key[3], itens=value) for key, value in sorted(by_discipline.items())],
          ['modulo', 'origem', 'disciplina', 'estado_catalogo', 'itens'])
summary = {'data_conferencia': CORTE, 'provisorio': True, 'totais': totals,
           'base_resumos_54_disciplinas': {'topicos': sum(baseline.values()), 'secoes': baseline_sections},
           'questoes_outubro': len(old['questions']), 'piloto_manifesto': len(pilot['questions']),
           'piloto_publicado_recibo': len(selected), 'piloto_retido': len(pilot['questions']) - len(selected),
           'questoes_locais_dezembro': local_count, 'fragmentos_legis': legal_fragments,
           'ids_em_grupos_enunciado_igual': len({identifier for group in duplicate_groups for identifier in group}),
           'grupos_com_mais_de_um_id_publicado_no_piloto': sum(len(set(group) & set(selected)) > 1 for group in duplicate_groups),
           'questoes_sem_disciplina_no_extrato': sum(row['disciplina'] == 'não informada no extrato' for row in qitems.values()),
           'anomalias_por_tipo': dict(Counter(issue['tipo'] for issue in issues)),
           'fontes': len(sources), 'versoes_resumos': len(variants)}
(OUT / 'T01-RECONCILIACAO.json').write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps(summary, ensure_ascii=False, indent=2))
