"""Reconcilia os extratos T01 já exportados. Sem rede, credenciais ou escrita remota."""
import csv
import hashlib
import json
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent


def load(name):
    return json.loads((ROOT / name).read_text(encoding='utf-8-sig'))


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def projection(value):
    return sha(json.dumps(value, sort_keys=True, ensure_ascii=False,
                          separators=(',', ':')).encode())


def csv_write(name, items, fields):
    with (ROOT / name).open('w', newline='', encoding='utf-8-sig') as file:
        writer = csv.DictWriter(file, fieldnames=fields)
        writer.writeheader()
        writer.writerows(items)


resumos = load('T01-ATUAL-EXTRATO-RESUMOS.json')['items']
other = load('T01-ATUAL-EXTRATO-QUESTOES-LEGIS.json')
questions, laws = other['questoes'], other['legis']
reader = load('T01-ATUAL-LEITOR.json')
observed = {item['id']: item for item in reader['evidence']}
with (ROOT / 'T01-CATALOGO.csv').open(encoding='utf-8-sig') as file:
    previous = list(csv.DictReader(file))
previous_keys = {(row['modulo'], row['id_estavel']): row for row in previous}
assert len(resumos) == len({row['topic_id'] for row in resumos}) == 549
assert all(row['total_topics'] == 549 for row in resumos)
assert len(questions) == len({row['id'] for row in questions}) == 1025
assert all(row['total_published'] == 1025 for row in questions)
assert len(laws) == len({row['law_id'] for row in laws}) == 106
assert all(row['total_laws'] == 106 for row in laws)

catalog, anomalies, differences = [], [], []


def issue(module, identifier, kind, detail):
    anomalies.append(dict(modulo=module, id_estavel=identifier, tipo=kind, detalhe=detail))


def row(module, identifier, dbid, discipline, title, version, hash_value, hash_scope,
        source, date, url, publication, state, reader_state, gaps, units):
    return dict(modulo=module, id_estavel=identifier, id_banco=dbid, disciplina=discipline,
                titulo=title, versao=version, sha256=hash_value, alcance_hash=hash_scope,
                fonte=source, corte_utc=date, leitor=url, publicacao_no_corte=publication,
                estado_candidato=state, conferencia_leitor=reader_state,
                lacunas=gaps, unidades=units, aceite_editorial_atual='não demonstrado',
                oferta_liberada='não')


for topic in resumos:
    identifier = topic['topic_id']
    sections = topic['sections']
    active = topic['archived_at'] is None
    evidence = observed.get(identifier)
    if not active:
        state, reader_state, gaps = 'fora da oferta', 'não conferido: arquivado', 'arquivado'
    elif not sections:
        state, reader_state, gaps = 'fora da oferta', 'não conferido: sem seções', 'sem conteúdo'
        issue('Resumos', identifier, 'topico_ativo_sem_secoes', 'Corte atual, não apenas snapshot de novembro.')
    else:
        assert evidence and evidence['heading_match']
        assert {section['id'] for section in evidence['sections']} == {section['section_id'] for section in sections}
        assert all(section['found'] and section['title_match'] for section in evidence['sections'])
        state, reader_state = 'publicado pendente', 'título e identidades de todas as seções conferidos'
        missing = [section['id'] for section in evidence['sections'] if not section['prefix_match']]
        gaps = 'aceite editorial; comparação textual integral e recursos'
        if missing:
            gaps += '; início textual sem coincidência automática em ' + str(len(missing)) + ' seções'
            for section_id in missing:
                issue('Resumos', identifier, 'prefixo_sem_coincidencia', section_id)
    for section in sections:
        if section['text_length'] == 0:
            issue('Resumos', identifier, 'secao_sem_texto', section['section_id'])
    version_projection = [{key: section[key] for key in
                           ['section_id', 'revision_id', 'text_sha256', 'sort_order']}
                          for section in sections]
    catalog.append(row('Resumos', identifier, '', topic['discipline'], topic['title'],
                       'IDs de revisão no extrato por seção', projection(version_projection),
                       'projeção ordenada: section_id, revision_id, text_sha256 e sort_order; não cobre recursos',
                       'T01-ATUAL-EXTRATO-RESUMOS.json', topic['captured_at_utc'],
                       'https://proconcursos.com.br/resumos/' + quote(identifier),
                       'ativo com seções' if active and sections else 'arquivado' if not active else 'ativo vazio',
                       state, reader_state, gaps, len(sections)))
    old = previous_keys.get(('Resumos', identifier))
    if not old:
        differences.append(dict(modulo='Resumos', id_estavel=identifier,
                                diferenca='novo ID no inventário', antes='', depois=str(len(sections)) + ' seções'))
    elif int(old['unidades']) != len(sections) or old['estado_catalogo'] != state:
        differences.append(dict(modulo='Resumos', id_estavel=identifier,
                                diferenca='contagem/situação documental mudou',
                                antes=old['unidades'] + ' seções; ' + old['estado_catalogo'],
                                depois=str(len(sections)) + ' seções; ' + state))

statement_groups = defaultdict(list)
for question in questions:
    identifier = question['external_id']
    assert question['status'] == 'published'
    assert question['explanation']['status'] == 'published'
    assert question['correct_label']
    assert any(option['label'] == question['correct_label'] for option in question['options'])
    statement_groups[question['statement_sha256']].append(identifier)
    disciplines = question['disciplines'] or []
    primary = [discipline for discipline in disciplines if discipline['is_primary']]
    if len(primary) != 1:
        issue('Questões', identifier, 'disciplina_primaria_nao_unica', str(len(primary)))
    if not question['statement_length']:
        issue('Questões', identifier, 'enunciado_vazio', '')
    for relation in question['topics'] or []:
        if relation['topic_id'] not in {topic['topic_id'] for topic in resumos}:
            issue('Questões', identifier, 'topico_sem_destino', relation['topic_id'])
    catalog.append(row('Questões', identifier, question['id'],
                       '; '.join(d['name'] for d in primary or disciplines) or question['subject'],
                       ' · '.join(str(question[key]) for key in ['institution', 'exam_year', 'position_name'])
                       + ' — ' + identifier.rsplit(':', 1)[-1],
                       str(question['updated_at']), projection(question),
                       'projeção integral do registro exportado: hashes de enunciado, opções, explicação e gabarito; inclui metadados e corte',
                       'T01-ATUAL-EXTRATO-QUESTOES-LEGIS.json', question['captured_at_utc'],
                       'https://proconcursos.com.br/resumos/dashboard/questoes?id=' + quote(identifier, safe=''),
                       question['status'], 'publicado pendente',
                       'catálogo autenticado mostrou 1.025; prova individual não preservada',
                       'conferência individual integral no leitor; aceite editorial e direitos', 1))

for hash_value, identifiers in statement_groups.items():
    if len(identifiers) > 1:
        issue('Questões', ';'.join(identifiers), 'enunciado_sha256_igual',
              hash_value + '; não excluir automaticamente: comparar origem, alternativas e gabarito')

f4 = json.loads(Path('Z:/PRO/legis/docs/controle/auditoria-publicadas/2026-12-06/F4-MANIFESTO-CANONICO.json').read_text(encoding='utf-8-sig'))
old_laws = {norm['slug']: norm for norm in f4['normas']}
for law in laws:
    identifier = law['slug']
    package_path = Path('Z:/PRO/legis/acervo/corrente') / (identifier + '.json')
    package = json.loads(package_path.read_text(encoding='utf-8-sig'))
    assert 'sha256:' + sha(package_path.read_bytes()) == old_laws[identifier]['arquivo_sha256']
    lines = [json.dumps([fragment['fragment_id'], fragment['stable_key'], fragment.get('parent_id'),
                         fragment['fragment_type'], fragment['reference'], fragment['order_index'],
                         fragment.get('official_text'), fragment.get('normalized_text')],
                        ensure_ascii=False, separators=(', ', ': '))
             for fragment in sorted(package['fragments'], key=lambda fragment: (fragment['order_index'], fragment['fragment_id']))]
    assert sha('\n'.join(lines).encode()) == law['fragment_rows_sha256'], identifier
    assert law['current_version_id'] == old_laws[identifier]['version_id']
    assert law['canonical_content_hash'] == old_laws[identifier]['canonical_content_hash']
    assert law['fragments'] == len(package['fragments'])
    assert law['duplicate_keys'] == 0
    catalog.append(row('Legis', identifier, law['law_id'], 'não informada; tipo=' + law['law_type'],
                       law['name'], law['current_version_id'], law['fragment_rows_sha256'],
                       'SHA-256 de linhas JSON PostgreSQL com UUID/chave/pai/tipo/referência/ordem/texto literal e normalizado; replay local idêntico',
                       'T01-ATUAL-EXTRATO-QUESTOES-LEGIS.json', law['captured_at_utc'],
                       'https://proconcursos.com.br/legis/' + quote(identifier) + '/integral',
                       law['status'] + '/' + law['version_status'], 'fora da oferta',
                       'CF e catálogo observados historicamente nesta coleta; sem prova individual preservada dos 106 leitores',
                       'conferência individual no leitor; auditoria integral e bloqueios G/J; disciplina curricular',
                       law['fragments']))

current_published_questions = {question['external_id'] for question in questions}
for old in previous:
    if old['modulo'] == 'Questões' and old['id_estavel'] not in current_published_questions:
        differences.append(dict(modulo='Questões', id_estavel=old['id_estavel'],
                                diferenca='não integra as questões published do corte atual',
                                antes=old['origem'] + '; ' + old['estado_catalogo'],
                                depois='não publicada neste extrato; não distingue draft, archived ou ausente'))

pilot = json.loads(Path('Z:/PRO/questoes/data/comentarios_v2/backup_publicacao_piloto_pre_apply.json').read_text(encoding='utf-8-sig'))
assert current_published_questions == {item['external_id'] for item in pilot['items']}
assert {question['id'] for question in questions} == {item['question_id'] for item in pilot['items']}

catalog.sort(key=lambda item: (item['modulo'], item['id_estavel']))
csv_write('T01-ATUAL-CATALOGO.csv', catalog, list(catalog[0]))
csv_write('T01-ATUAL-ANOMALIAS.csv', anomalies, ['modulo', 'id_estavel', 'tipo', 'detalhe'])
csv_write('T01-ATUAL-DIFERENCAS.csv', differences, ['modulo', 'id_estavel', 'diferenca', 'antes', 'depois'])
csv_write('T01-ATUAL-PENDENCIAS-LEITOR.csv',
          [dict(modulo=item['modulo'], id_estavel=item['id_estavel'], leitor=item['leitor'],
                pendencia=item['lacunas']) for item in catalog],
          ['modulo', 'id_estavel', 'leitor', 'pendencia'])
discipline_counts = Counter((item['modulo'], item['disciplina'], item['publicacao_no_corte']) for item in catalog)
csv_write('T01-ATUAL-DISCIPLINAS.csv',
          [dict(modulo=key[0], disciplina=key[1], situacao=key[2], itens=value)
           for key, value in sorted(discipline_counts.items())],
          ['modulo', 'disciplina', 'situacao', 'itens'])
files = [ROOT / name for name in ['T01-ATUAL-ESQUEMA.json', 'T01-ATUAL-EXTRATO-RESUMOS.json',
                                 'T01-ATUAL-EXTRATO-QUESTOES-LEGIS.json', 'T01-ATUAL-LEITOR.json']]
manifest = dict(escopo='extrato atual de metadados/hashes, sem texto integral de todos os itens; leitura autenticada parcial',
                atomico_entre_modulos=False,
                arquivos=[dict(arquivo=file.name, bytes=file.stat().st_size,
                               sha256=sha(file.read_bytes())) for file in files],
                totais=dict(cadastros_resumos=len(resumos), ativos_resumos=sum(not t['archived_at'] for t in resumos),
                            resumos_com_conteudo=sum(not t['archived_at'] and bool(t['sections']) for t in resumos),
                            resumos_vazios=sum(not t['archived_at'] and not t['sections'] for t in resumos),
                            secoes=sum(len(t['sections']) for t in resumos),
                            questoes_publicadas=len(questions), normas_publicadas=len(laws),
                            fragmentos=sum(law['fragments'] for law in laws),
                            linhas_catalogo=len(catalog), resumos_conferidos=len(observed),
                            secoes_com_prefixo_conferido=sum(section['prefix_match'] for entry in observed.values() for section in entry['sections']),
                            secoes_sem_coincidencia_de_prefixo=sum(not section['prefix_match'] for entry in observed.values() for section in entry['sections'])),
                verificacoes=dict(legis_replay_integral_igual_f4=106,
                                  questoes_identicas_a_selecao_07_12_por_uuid_e_external_id=True,
                                  questoes_com_gabarito_e_explicacao_publicada=1025,
                                  catalogo_chaves_unicas=len({(item['modulo'], item['id_estavel']) for item in catalog}),
                                  anomalias=dict(Counter(item['tipo'] for item in anomalies))),
                limites=['sem revisão jurídica nova', 'sem conta sintética/isolamento',
                         'sem escrita remota de conteúdo', 'sem prova preservada individual das 1.025 questões e 106 leitores legais',
                         'recurso de leitura estruturada do navegador indisponível na retomada; interface nativa sem coleta integral por ID'])
assert manifest['totais']['linhas_catalogo'] == 1680
assert manifest['totais']['resumos_conferidos'] == 373
assert manifest['totais']['secoes'] == 2162
assert manifest['totais']['secoes_sem_coincidencia_de_prefixo'] == 87
(ROOT / 'T01-ATUAL-VALIDACAO.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps(manifest['totais'], ensure_ascii=False))
print(json.dumps(manifest['verificacoes'], ensure_ascii=False))
