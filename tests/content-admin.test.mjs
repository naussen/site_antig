import test from "node:test";
import assert from "node:assert/strict";
import "./content-import-governance.test.mjs";
import {
  assertBatchMode,
  assertConfirmation,
  assertPreservedFlashcardIdentities,
  buildTopicRow,
  getBatchSortOrder,
  requireText,
  validateBatchEntries,
  validateImportPayload,
  validateImportPayloadPreservingFlashcards,
} from "../scripts/content-admin.mjs";
import { TOPIC_ID_REDIRECTS } from "../src/lib/content/topic-id.mjs";
import { getFlashcardContentIssue } from "../src/lib/content/flashcard.mjs";
import { repairMermaidTransportNoise } from "../src/lib/mermaid/repair-transport-noise.mjs";
import {
  buildPortugueseFlashcards,
  classifyPortugueseFlashcard,
  normalizeAttachedFlashcard,
  parseTwoColumnCsv,
  repairMalformedAttachedFlashcard,
} from "../src/lib/content/portuguese-flashcard-import.mjs";
import { buildAccountingFlashcards, classifyAccountingFlashcard } from "../src/lib/content/accounting-flashcard-import.mjs";
import { buildAuditFlashcards, classifyAuditFlashcard } from "../src/lib/content/audit-flashcard-import.mjs";
import { buildPublicAdministrationFlashcards, classifyPublicAdministrationFlashcard } from "../src/lib/content/public-administration-flashcard-import.mjs";
import { buildGeneralAdministrationFlashcards, classifyGeneralAdministrationFlashcard } from "../src/lib/content/general-administration-flashcard-import.mjs";

function validPayload() {
  return {
    topic_id: "direito-constitucional",
    discipline: "Direito Constitucional",
    topic_title: "Direito Constitucional",
    sections: [
      {
        section_id: "direito-constitucional-sec-01",
        title: "Introdução",
        content_markdown: "Conteúdo",
        callouts: [],
        mnemonics: [],
        flashcards: [],
        mermaid_mindmap: "",
      },
    ],
  };
}

test("aceita o mesmo contrato básico da API de importação", () => {
  const parsed = validateImportPayload(validPayload());
  assert.equal(parsed.topic_id, "direito-constitucional");
  assert.equal(parsed.sections.length, 1);
});

test("rejeita marcador técnico @@@ no corpo do Markdown", () => {
  const payload = validPayload();
  payload.sections[0].content_markdown = "Introdução\n\n@@@Subtítulo técnico\n\nConteúdo";

  assert.throws(
    () => validateImportPayload(payload),
    /marcador técnico @@@/i,
  );
});

test("aceita flashcards C/E com e sem identificação da prova", () => {
  const original = {
    question: "[CERTO/ERRADO] A assertiva segue o modelo Certo/Errado.",
    answer: "Gabarito: CERTO. Justificativa: O item apresenta uma assertiva julgável.",
  };
  const sourced = {
    ...original,
    source: {
      board: "CEBRASPE",
      year: 2025,
      exam: "Concurso de teste",
      question_id: "Q-17",
      status: "valid",
    },
  };
  const payload = validPayload();
  payload.sections[0].flashcards = [original, sourced];
  assert.deepEqual(validateImportPayload(payload).sections[0].flashcards, [original, sourced]);
});

test("valida o formato C/E e rejeita dados de prova inválidos quando informados", () => {
  const card = {
    question: "[CERTO/ERRADO] A assertiva segue o modelo Certo/Errado.",
    answer: "Gabarito: CERTO. Justificativa: O item apresenta uma assertiva julgável.",
  };
  const payload = validPayload();
  for (const [invalid, message] of [
    [{ ...card, question: "Assertiva sem indicação de formato" }, /enunciado/i],
    [{ ...card, answer: "CERTO" }, /resposta C\/E inválida/i],
    [{ ...card, source: {} }, /source/i],
    [{ ...card, source: null }, /source/i],
    [{
      ...card,
      source: { board: "CEBRASPE", year: 2025, exam: "Concurso de teste", question_id: "Q-17", status: "annulled" },
    }, /source\.status/i],
  ]) {
    payload.sections[0].flashcards = [invalid];
    assert.throws(() => validateImportPayload(payload), message);
  }
});

test("identifica análise estatística sem excluir flashcard C/E de conteúdo", () => {
  assert.match(
    getFlashcardContentIssue({
      question: "[CERTO/ERRADO] A análise estatística das bancas indica 20% de cobrança.",
      answer: "Gabarito: ERRADO. Justificativa: O percentual não reforça o tópico.",
    }),
    /análise estatística/i,
  );
  assert.equal(getFlashcardContentIssue({
    question: "[CERTO/ERRADO] O sujeito pode estar oculto.",
    answer: "Gabarito: CERTO. Justificativa: A desinência verbal pode identificá-lo.",
  }), null);
  assert.match(getFlashcardContentIssue({
    question: "[CERTO/ERRADO] A resposta correta para “Assertiva” é “Gabarito: ERRADO”.",
    answer: "Gabarito: CERTO. Justificativa: Gabarito exposto indevidamente.",
  }), /expõe o gabarito/i);
});

test("repara somente o ruído Mermaid repetido observado no log", () => {
  const marker = "-->--->--->>-->";
  const valid = "flowchart TB\n  A[Início] --> B[Fim]";
  const corrupted = [...valid].map((character) => `${marker}${character}`).join("");
  assert.equal(repairMermaidTransportNoise(corrupted), valid);
  assert.equal(repairMermaidTransportNoise("flowchart TB\n  A --> B"), "flowchart TB\n  A --> B");
});

test("reduz ordinais repetidos somente no nó correspondente da linha do tempo", () => {
  const corrupted = [
    "flowchart TB",
    '  inicio["PES - Dimensões"]',
    '  etapa_1["01 · 01 · 01<br/>· 01 · Projeto de Governo"]',
    '  etapa_2["02 · 02<br/>· 02 · Governabilidade"]',
    '  inicio --> etapa_1',
    '  etapa_1 --> etapa_2',
  ].join("\n");
  const repaired = repairMermaidTransportNoise(corrupted);

  assert.match(repaired, /etapa_1\["01 · Projeto de Governo"\]/u);
  assert.match(repaired, /etapa_2\["02 · Governabilidade"\]/u);
  assert.doesNotMatch(repaired, /01 · 01|02 · 02/u);
  assert.equal(
    repairMermaidTransportNoise('flowchart TB\n  regra["01 · 01 · prazo legal"]'),
    'flowchart TB\n  regra["01 · 01 · prazo legal"]',
  );
});

test("lê CSV de duas colunas com vírgulas e aspas escapadas", () => {
  assert.deepEqual(parseTwoColumnCsv('"Questão, com vírgula","Resposta com ""aspas"""\n'), [{
    question: "Questão, com vírgula",
    answer: 'Resposta com "aspas"',
  }]);
});

test("converte pergunta e assertiva anexadas para o padrão C/E", () => {
  assert.deepEqual(normalizeAttachedFlashcard({
    question: "Qual é a regra?",
    answer: "A regra correta.",
  }), {
    question: "[CERTO/ERRADO] A resposta correta para “Qual é a regra?” é “A regra correta.”.",
    answer: "Gabarito: CERTO. Justificativa: A regra correta.",
  });
  assert.deepEqual(normalizeAttachedFlashcard({
    question: "Julgue a assertiva: Usa-se hífen neste caso.",
    answer: "Gabarito: ERRADO. Comentário: O hífen não é empregado.",
  }), {
    question: "[CERTO/ERRADO] Usa-se hífen neste caso.",
    answer: "Gabarito: ERRADO. Justificativa: O hífen não é empregado.",
  });
  assert.deepEqual(normalizeAttachedFlashcard({
    question: "Julgue a assertiva: A prudência apoia a neutralidade.",
    answer: "Gabarito: CERTO. Comentário do Professor: A cautela não autoriza viés deliberado.",
  }), {
    question: "[CERTO/ERRADO] A prudência apoia a neutralidade.",
    answer: "Gabarito: CERTO. Justificativa: A cautela não autoriza viés deliberado.",
  });
  assert.deepEqual(normalizeAttachedFlashcard({
    question: "Bloco 5: O desfecho real diferente da estimativa configura, por si só, distorção.",
    answer: "Gabarito: ERRADO\nComentário do Professor: A diferença não indica necessariamente uma distorção.",
  }), {
    question: "[CERTO/ERRADO] O desfecho real diferente da estimativa configura, por si só, distorção.",
    answer: "Gabarito: ERRADO. Justificativa: A diferença não indica necessariamente uma distorção.",
  });
});

test("repara flashcard anexado que expôs gabarito no enunciado", () => {
  const originalQuestion = "Bloco 5: O desfecho real diferente da estimativa configura, por si só, distorção.";
  const originalAnswer = "Gabarito: ERRADO\nComentário do Professor: A diferença não indica necessariamente uma distorção.";

  assert.deepEqual(repairMalformedAttachedFlashcard({
    question: `[CERTO/ERRADO] A resposta correta para “${originalQuestion}” é “${originalAnswer}”.`,
    answer: `Gabarito: CERTO. Justificativa: ${originalAnswer}`,
  }), {
    question: "[CERTO/ERRADO] O desfecho real diferente da estimativa configura, por si só, distorção.",
    answer: "Gabarito: ERRADO. Justificativa: A diferença não indica necessariamente uma distorção.",
  });
});

test("classifica flashcards de Português em seções temáticas", () => {
  assert.equal(classifyPortugueseFlashcard({ question: "O prefixo exige hífen.", answer: "Certo." }), "fonetica-sec-04");
  assert.equal(classifyPortugueseFlashcard({ question: "O verbo intervir deriva de vir.", answer: "Certo." }), "morfologia-sec-05");
  assert.equal(classifyPortugueseFlashcard({ question: "A crase é facultativa antes de possessivo.", answer: "Certo." }), "sintaxe-sec-07");
  assert.equal(classifyPortugueseFlashcard({ question: "Em Redação Oficial, deve haver impessoalidade.", answer: "Certo." }), "redacao-oficial-sec-02");
  assert.equal(classifyPortugueseFlashcard({ question: "Qual é a forma da terceira pessoa do plural do verbo deter?", answer: "Detiveram." }), "morfologia-sec-05");
  assert.equal(classifyPortugueseFlashcard({ question: "Como se forma o plural de salário-família?", answer: "Salários-família." }), "morfologia-sec-03");
  assert.equal(classifyPortugueseFlashcard({ question: "O uso da vírgula é obrigatório e altera o sentido se for omitida.", answer: "Certo." }), "sintaxe-sec-01");
  assert.equal(classifyPortugueseFlashcard({ question: "Em Sabe-se que haverá prova, o vocábulo que é pronome relativo.", answer: "Errado." }), "sintaxe-sec-11");
  assert.equal(classifyPortugueseFlashcard({ question: "Por que as proparoxítonas são acentuadas?", answer: "Regra geral." }), "fonetica-sec-02");
  assert.equal(classifyPortugueseFlashcard({ question: "O uso do por que ocorre em frases interrogativas.", answer: "Certo." }), "outros-topicos-sec-03");
  assert.equal(buildPortugueseFlashcards([{
    fileName: "anexo.csv",
    content: '"O pronome relativo cujo indica posse.","Gabarito: CERTO. Cujo relaciona dois substantivos."\n',
  }]).length, 1);
});

test("classifica flashcards de Contabilidade nas seções temáticas", () => {
  assert.equal(classifyAccountingFlashcard({ question: "O CPC 00 exige neutralidade.", answer: "Certo." }), "cpc-00-estrutura-conceitual-sec-02");
  assert.equal(classifyAccountingFlashcard({ question: "O valor recuperável do CPC 01 considera valor em uso.", answer: "Certo." }), "cpc-01-teste-de-recuperabilidade-sec-01");
  assert.equal(classifyAccountingFlashcard({ question: "O método de equivalência patrimonial reconhece dividendos.", answer: "Certo." }), "cpc-18-investimento-em-coligada-controlada-e-empreendimento-controlado-em-conjunto-ecc-sec-02");
  assert.equal(classifyAccountingFlashcard({ question: "A DVA demonstra o valor adicionado.", answer: "Certo." }), "cpc-26-demonstracoes-contabeis-sec-11");
  assert.equal(buildAccountingFlashcards([{ fileName: "anexo.csv", content: '"O CPC 16 trata de estoques.","Gabarito: CERTO. Justificativa: O CPC 16 disciplina os estoques."\n' }]).length, 1);
});

test("classifica flashcards de Auditoria nas seções temáticas", () => {
  assert.equal(classifyAuditFlashcard({ question: "A ameaça de autorrevisão compromete a independência.", answer: "Certo." }), "independencia-sec-01");
  assert.equal(classifyAuditFlashcard({ question: "A estratégia global orienta o planejamento da auditoria.", answer: "Certo." }), "auditoria-planejamento-da-auditoria-nbc-ta-300-sec-01");
  assert.equal(classifyAuditFlashcard({ question: "A estratificação divide a população em subpopulações homogêneas.", answer: "Certo." }), "amostragem-sec-03");
  assert.equal(classifyAuditFlashcard({ question: "O parágrafo de ênfase não modifica a opinião do auditor.", answer: "Certo." }), "relatorio-de-auditoria-nbc-ta-700-701-705-e-706-sec-05");
  assert.equal(buildAuditFlashcards([{
    fileName: "anexo.csv",
    content: '"A circularização negativa exige resposta apenas em caso de discordância.","Gabarito: CERTO. Justificativa: A resposta é solicitada quando há divergência."\n',
  }]).length, 1);
});

test("classifica flashcards de Administração Pública nas seções temáticas", () => {
  assert.equal(classifyPublicAdministrationFlashcard({ question: "O modelo patrimonialista não separa o patrimônio público do privado.", answer: "Certo." }), "modelos-teoricos-e-evolucao-da-adm-publica-no-brasil-sec-02");
  assert.equal(classifyPublicAdministrationFlashcard({ question: "O Decreto-Lei 200 instituiu a descentralização administrativa.", answer: "Certo." }), "modelos-teoricos-e-evolucao-da-adm-publica-no-brasil-sec-03");
  assert.equal(classifyPublicAdministrationFlashcard({ question: "A governabilidade depende de apoio político.", answer: "Certo." }), "governabilidade-e-governanca-sec-01");
  assert.equal(classifyPublicAdministrationFlashcard({ question: "A accountability horizontal é exercida por órgãos de controle.", answer: "Certo." }), "transparencia-e-accountability-sec-10");
  assert.equal(classifyPublicAdministrationFlashcard({ question: "O Comprasnet é uma relação G2B no governo eletrônico.", answer: "Certo." }), "governo-eletronico-sec-01");
  assert.equal(classifyPublicAdministrationFlashcard({ question: "A LC 131 exige transparência da execução orçamentária.", answer: "Certo." }), "transparencia-e-accountability-sec-09");
  assert.equal(classifyPublicAdministrationFlashcard({ question: "O incrementalismo prevê mudanças graduais.", answer: "Certo." }), "politicas-publicas-sec-02");
  assert.equal(classifyPublicAdministrationFlashcard({ question: "A estrutura matricial combina estruturas funcional e por projetos.", answer: "Certo." }), "processo-de-organizacao-sec-01");
  assert.equal(buildPublicAdministrationFlashcards([{ fileName: "anexo.csv", content: '"A governabilidade depende de apoio político.","Gabarito: CERTO. Justificativa: Há apoio político."\\n' }]).length, 1);
});

test("preserva flashcards legados sem aceitar formato inválido na importação padrão", () => {
  const payload = validPayload();
  payload.sections[0].flashcards = [{ question: "Legado", answer: "Resposta" }];
  const snapshot = structuredClone(payload);

  assert.throws(() => validateImportPayload(payload), /enunciado/i);
  const parsed = validateImportPayloadPreservingFlashcards(payload);
  assert.deepEqual(parsed.sections[0].flashcards, []);
  assert.deepEqual(payload, snapshot);
});

test("modo de preservação não aceita seção sustentada apenas por flashcard", () => {
  const payload = validPayload();
  payload.sections[0].content_markdown = "";
  payload.sections[0].flashcards = [{ question: "Legado", answer: "Resposta" }];
  assert.throws(
    () => validateImportPayloadPreservingFlashcards(payload),
    /não possui conteúdo nem recurso didático/i
  );
});

function preservedIdentityFixture() {
  const payload = validPayload();
  payload.sections[0].content_unit_id = "11111111-1111-4111-8111-111111111111";
  payload.sections[0].stable_key = "introducao";
  const existing = [{
    section_id: payload.sections[0].section_id,
    content_unit_id: payload.sections[0].content_unit_id,
    stable_key: payload.sections[0].stable_key,
    topic_id: payload.topic_id,
    archived_at: null,
  }];

  return { payload, existing };
}

test("modo de preservação permite adicionar seção nova sem flashcards", () => {
  const { payload, existing } = preservedIdentityFixture();
  payload.sections.push({
    ...payload.sections[0],
    section_id: "direito-constitucional-sec-02",
    content_unit_id: "22222222-2222-4222-8222-222222222222",
    stable_key: "controle-de-constitucionalidade",
    title: "Controle de Constitucionalidade",
    flashcards: [],
  });

  assert.doesNotThrow(() => assertPreservedFlashcardIdentities(existing, payload));
});

test("modo de preservação rejeita flashcard em seção nova", () => {
  const { payload, existing } = preservedIdentityFixture();
  payload.sections.push({
    ...payload.sections[0],
    section_id: "direito-constitucional-sec-02",
    content_unit_id: "22222222-2222-4222-8222-222222222222",
    stable_key: "controle-de-constitucionalidade",
    title: "Controle de Constitucionalidade",
    flashcards: [{ question: "Nova", answer: "Resposta" }],
  });
  const parsed = validateImportPayloadPreservingFlashcards(payload);

  assert.throws(
    () => assertPreservedFlashcardIdentities(existing, parsed),
    /flashcards vazio na nova seção/i
  );
});

test("modo de preservação rejeita ausência de seção ativa existente", () => {
  const { payload, existing } = preservedIdentityFixture();
  assert.throws(
    () => assertPreservedFlashcardIdentities([
      ...existing,
      {
        section_id: "direito-constitucional-sec-02",
        content_unit_id: "22222222-2222-4222-8222-222222222222",
        stable_key: "controle-de-constitucionalidade",
        topic_id: payload.topic_id,
        archived_at: null,
      },
    ], payload),
    /todas as seções ativas existentes continuem presentes|continue presente/i
  );
});

test("modo de preservação rejeita identidade alterada em seção existente", () => {
  const { payload, existing } = preservedIdentityFixture();
  payload.sections[0].stable_key = "outra-chave";
  assert.throws(
    () => assertPreservedFlashcardIdentities(existing, payload),
    /identidade permanente exata/i
  );
});

test("modo de preservação rejeita restauração de seção arquivada", () => {
  const { payload, existing } = preservedIdentityFixture();
  existing[0].archived_at = "2026-09-20T00:00:00.000Z";
  assert.throws(
    () => assertPreservedFlashcardIdentities(existing, payload),
    /restaurar a seção arquivada/i
  );
});

test("classifica flashcards de Administração Geral nas seções temáticas", () => {
  assert.equal(classifyGeneralAdministrationFlashcard({ question: "A Teoria Científica de Taylor adota o Homo Economicus.", answer: "Certo." }), "teorias-da-administracao-e-das-organizacoes-sec-02");
  assert.equal(classifyGeneralAdministrationFlashcard({ question: "A Teoria Burocrática de Weber valoriza a formalização.", answer: "Certo." }), "teorias-da-administracao-e-das-organizacoes-sec-02");
  assert.equal(classifyGeneralAdministrationFlashcard({ question: "A Matriz SWOT avalia ambientes interno e externo.", answer: "Certo." }), "planejamento-sec-05");
  assert.equal(classifyGeneralAdministrationFlashcard({ question: "A estrutura matricial rompe a unidade de comando.", answer: "Certo." }), "organizacao-sec-02");
  assert.equal(classifyGeneralAdministrationFlashcard({ question: "A teoria de Herzberg distingue fatores higiênicos e motivacionais.", answer: "Certo." }), "direcao-sec-03");
  assert.equal(classifyGeneralAdministrationFlashcard({ question: "O feedback reduz ruídos no processo de comunicação.", answer: "Certo." }), "comunicacao-sec-01");
  assert.equal(classifyGeneralAdministrationFlashcard({ question: "O Fast Tracking busca reduzir o prazo do projeto.", answer: "Certo." }), "gestao-de-projetos-sec-05");
  assert.equal(classifyGeneralAdministrationFlashcard({ question: "O Diagrama de Ishikawa identifica causas de problemas.", answer: "Certo." }), "gestao-da-qualidade-sec-04");
  assert.equal(buildGeneralAdministrationFlashcards([{ fileName: "anexo.csv", content: '"A Matriz GUT prioriza problemas.","Gabarito: CERTO. Justificativa: Usa gravidade, urgência e tendência."\\n' }]).length, 1);
});

test("rejeita topic_id com palavras fragmentadas por hífens", () => {
  const payload = validPayload();
  payload.topic_id = "d-ef-in-i-co-es-e-ti-p-o-s-d-e-g-a-sto-s";
  payload.topic_title = "Definições e Tipos de Gastos";
  payload.sections[0].section_id = `${payload.topic_id}-sec-01`;

  assert.throws(() => validateImportPayload(payload), /fragmenta palavras do título/);
});

test("preserva topic_id legado coerente mesmo quando difere do título", () => {
  const payload = validPayload();
  payload.topic_id = "abrangencia-arts-1-e-2";
  payload.topic_title = "Acesso à Informação";
  payload.sections[0].section_id = `${payload.topic_id}-sec-01`;

  assert.doesNotThrow(() => validateImportPayload(payload));
});

test("não infere fragmentação a partir de título legado com mojibake", () => {
  const payload = validPayload();
  payload.topic_id = "conceitos-basicos-da-contabilidade";
  payload.topic_title = "Conceitos bÃƒÂ¡sicos da contabilidade";
  payload.sections[0].section_id = `${payload.topic_id}-sec-01`;

  assert.doesNotThrow(() => validateImportPayload(payload));
});

test("mantém os 30 redirects de topic_id únicos e inclui o caso reportado", () => {
  assert.equal(TOPIC_ID_REDIRECTS.length, 30);
  assert.equal(new Set(TOPIC_ID_REDIRECTS.map((item) => item.oldTopicId)).size, 30);
  assert.equal(new Set(TOPIC_ID_REDIRECTS.map((item) => item.newTopicId)).size, 30);
  assert.deepEqual(
    TOPIC_ID_REDIRECTS.find((item) => item.oldTopicId.startsWith("d-ef-in-i")),
    {
      oldTopicId: "d-ef-in-i-co-es-e-ti-p-o-s-d-e-g-a-sto-s",
      newTopicId: "definicoes-e-tipos-de-gastos",
    }
  );
});

test("aplica valores opcionais compatíveis com a API", () => {
  const payload = validPayload();
  delete payload.discipline;
  delete payload.sections[0].mermaid_mindmap;

  const parsed = validateImportPayload(payload);
  assert.equal(parsed.discipline, "Geral");
  assert.equal(parsed.sections[0].mermaid_mindmap, "");
});

test("aceita identidade permanente e deixa ordenação independente do section_id", () => {
  const payload = validPayload();
  payload.sections[0].section_id = "direito-constitucional-introducao-legado";
  payload.sections[0].content_unit_id = "00000000-0000-4000-8000-000000000001";
  payload.sections[0].stable_key = "introducao";

  assert.doesNotThrow(() => validateImportPayload(payload));
});

test("rejeita identidade parcial ou duplicada sem quebrar payload legado", () => {
  const partial = validPayload();
  partial.sections[0].content_unit_id = "00000000-0000-4000-8000-000000000001";
  assert.throws(() => validateImportPayload(partial), /devem ser informados juntos/);

  const duplicated = validPayload();
  duplicated.sections = [
    {
      ...duplicated.sections[0],
      content_unit_id: "00000000-0000-4000-8000-000000000001",
      stable_key: "introducao",
    },
    {
      ...duplicated.sections[0],
      section_id: "direito-constitucional-sec-02",
      title: "Aplicação",
      content_unit_id: "00000000-0000-4000-8000-000000000001",
      stable_key: "aplicacao",
    },
  ];
  assert.throws(() => validateImportPayload(duplicated), /content_unit_id duplicado/);
});

test("aceita Mermaid estático e preserva quebra visual permitida", () => {
  const payload = validPayload();
  payload.sections[0].mermaid_mindmap = [
    "flowchart TD",
    '  A["Regra<br/>principal"] --> B[Exceção]',
  ].join("\n");

  assert.doesNotThrow(() => validateImportPayload(payload));
});

test("rejeita interações, protocolos executáveis e HTML em Mermaid", () => {
  const maliciousSources = [
    'flowchart TD\n  A[Material]\n  click A "javascript:alert(document.domain)"',
    'flowchart TD; A[Material]; click A "https://example.com"',
    '%%{init: {"securityLevel": "loose"}}%%\nflowchart TD\n  A --> B',
    '---\nconfig:\n  htmlLabels: true\n---\nflowchart TD\n  A --> B',
    'flowchart TD\n  A[Raiz] --> B[Ramo]\n  classDef destaque fill:#001a4d,color:#ffffff',
    'flowchart TD\n  A["<img src=x onerror=alert(1)>"] --> B',
  ];

  for (const source of maliciousSources) {
    const payload = validPayload();
    payload.sections[0].mermaid_mindmap = source;
    assert.throws(() => validateImportPayload(payload), /Mermaid|permitid|Protocolos|Tags HTML/);
  }
});

test("rejeita section_id duplicado no mesmo arquivo", () => {
  const payload = validPayload();
  payload.sections.push({ ...payload.sections[0] });

  assert.throws(() => validateImportPayload(payload), /section_id duplicado/);
});

test("rejeita section_id fora da sequência canônica", () => {
  const payload = validPayload();
  payload.sections[0].section_id = "direito-constitucional-sec-09";

  assert.throws(() => validateImportPayload(payload), /ID fora do padrão sequencial/);
});

test("rejeita título de seção duplicado sem diferenciar caixa ou acento", () => {
  const payload = validPayload();
  payload.sections.push({
    ...payload.sections[0],
    section_id: "direito-constitucional-sec-02",
    title: "introducao",
  });

  assert.throws(() => validateImportPayload(payload), /Título de seção duplicado/);
});

test("rejeita título descritivo em caixa alta e preserva siglas", () => {
  const payload = validPayload();
  payload.sections[0].title = "AUDITORIA INTERNA (NBC TI 01)";
  assert.throws(() => validateImportPayload(payload), /capitalização editorial/);

  payload.sections[0].title = "ICMS";
  assert.doesNotThrow(() => validateImportPayload(payload));

  payload.sections[0].title = "IPVA";
  payload.sections[0].content_markdown = "O IPVA é um imposto estadual.";
  assert.doesNotThrow(() => validateImportPayload(payload));

  payload.sections[0].title = "ERRO";
  payload.sections[0].content_markdown = "O erro é uma distorção não intencional.";
  assert.throws(() => validateImportPayload(payload), /capitalização editorial/);
});

test("rejeita DOUTINA e seção sem conteúdo útil", () => {
  const typoPayload = validPayload();
  typoPayload.sections[0].title = "Princípios de controle interno (DOUTINA)";
  assert.throws(() => validateImportPayload(typoPayload), /doutrina/);

  const emptyPayload = validPayload();
  emptyPayload.sections[0].content_markdown = "";
  assert.throws(() => validateImportPayload(emptyPayload), /não possui conteúdo/);
});

test("rejeita payload sem seções", () => {
  const payload = validPayload();
  payload.sections = [];

  assert.throws(() => validateImportPayload(payload), /Pelo menos uma seção/);
});

test("normaliza argumentos textuais e rejeita vazio", () => {
  assert.equal(requireText("  Novo título  ", "título"), "Novo título");
  assert.throws(() => requireText("   ", "título"), /título é obrigatório/);
});

test("operações destrutivas exigem confirmação literal", () => {
  assert.doesNotThrow(() => assertConfirmation("modulo-1", "modulo-1"));
  assert.throws(() => assertConfirmation("modulo-1", undefined), /Confirmação inválida/);
  assert.throws(() => assertConfirmation("modulo-1", "modulo-2"), /Confirmação inválida/);
});

test("lote exige exatamente um entre dry-run e apply", () => {
  assert.doesNotThrow(() => assertBatchMode(true, false));
  assert.doesNotThrow(() => assertBatchMode(false, true));
  assert.throws(() => assertBatchMode(false, false), /exatamente um modo/);
  assert.throws(() => assertBatchMode(true, true), /exatamente um modo/);
});

test("lote preserva o prefixo numérico do arquivo, inclusive com lacunas", () => {
  assert.equal(getBatchSortOrder("008_modulo.json", 8), 8);
  assert.equal(getBatchSortOrder("010_modulo.json", 9), 10);
  assert.equal(getBatchSortOrder("modulo-sem-prefixo.json", 3), 3);
});

test("monta tópico com ordem apenas quando fornecida pelo lote", () => {
  assert.deepEqual(buildTopicRow(validPayload(), 10), {
    topic_id: "direito-constitucional",
    discipline: "Direito Constitucional",
    title: "Direito Constitucional",
    sort_order: 10,
  });
  assert.equal("sort_order" in buildTopicRow(validPayload()), false);
});

test("lote rejeita topic_id repetido entre arquivos", () => {
  const payload = validPayload();
  assert.throws(
    () =>
      validateBatchEntries([
        { filePath: "01.json", payload },
        { filePath: "02.json", payload: { ...validPayload() } },
      ]),
    /topic_id .* aparece em 01\.json e 02\.json/
  );
});

test("lote rejeita section_id repetido entre módulos", () => {
  const first = validPayload();
  const second = validPayload();
  second.topic_id = "outro-modulo";

  assert.throws(
    () =>
      validateBatchEntries([
        { filePath: "01.json", payload: first },
        { filePath: "02.json", payload: second },
      ]),
    /section_id .* aparece em 01\.json .* e 02\.json/
  );
});

test("lote rejeita ordem repetida dentro da mesma disciplina", () => {
  const first = validPayload();
  const second = validPayload();
  second.topic_id = "outro-modulo";
  second.sections[0].section_id = "outro-modulo-sec-01";

  assert.throws(
    () =>
      validateBatchEntries([
        { filePath: "001_a.json", sortOrder: 1, payload: first },
        { filePath: "001_b.json", sortOrder: 1, payload: second },
      ]),
    /ordem 1 .* aparece em 001_a\.json e 001_b\.json/
  );
});
