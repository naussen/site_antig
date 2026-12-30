import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  groupReviewQuestions,
  loadReviewPage,
  removeReviewMark,
  REVIEW_PAGE_SIZE,
} from "../src/app/dashboard/questoes/revisar/review-data.mjs";

const discipline = (slug, name, is_primary = true) => ({ slug, name, is_primary });
const question = (id, disciplines = [], extra = {}) => ({ id, disciplines, ...extra });

test("revisão agrupa pela disciplina principal, ordena e preserva questões sem disciplina", () => {
  const questions = [
    question("1", [discipline("portugues", "Português", false), discipline("administrativo", "Administrativo")]),
    question("2", [discipline("portugues", "Português")]),
    question("3"),
    question("4", [discipline("portugues", "Português", false)]),
  ];
  const groups = groupReviewQuestions([...questions, questions[0]]);
  assert.deepEqual(groups.map(({ name }) => name), ["Administrativo", "Português", "Sem disciplina"]);
  assert.deepEqual(groups.map(({ questions: items }) => items.map(({ id }) => id)), [["1"], ["2", "4"], ["3"]]);
});

function accountClient(account, store, calls = []) {
  return {
    calls,
    async rpc(name, args) {
      calls.push({ name, args });
      const ownQuestions = store[account];
      if (name === "list_questions_filtered_v2") {
        assert.equal(args.p_review_filter, "marked");
        const marked = ownQuestions.filter((item) => item.preference.marked_for_review);
        const index = args.p_after_id ? marked.findIndex(({ id }) => id === args.p_after_id) + 1 : 0;
        const items = marked.slice(index, index + args.p_limit);
        return { error: null, data: { items, total_count: marked.length, next_cursor: index + items.length < marked.length ? items.at(-1).id : null } };
      }
      if (name === "set_question_preference") {
        const target = ownQuestions.find(({ id }) => id === args.p_question_id);
        if (!target) return { error: { message: "forbidden" }, data: null };
        target.preference.marked_for_review = args.p_marked_for_review;
        return { error: null, data: { ...target.preference } };
      }
      throw new Error("RPC inesperada");
    },
  };
}

test("paginação entrega todas as marcadas além de vinte sem consultar o acervo inteiro", async () => {
  const marked = Array.from({ length: 45 }, (_, index) => question(String(index + 1), [], { preference: { marked_for_review: true } }));
  const client = accountClient("a", { a: [...marked, question("outra", [], { preference: { marked_for_review: false } })] });
  const first = await loadReviewPage(client);
  assert.equal(first.items.length, REVIEW_PAGE_SIZE);
  assert.equal(first.total_count, 45);
  assert.ok(first.next_cursor);
  assert.equal(client.calls.length, 1, "não antecipa páginas sem ação do usuário");
  const second = await loadReviewPage(client, first.next_cursor);
  const third = await loadReviewPage(client, second.next_cursor);
  assert.equal(third.next_cursor, null);
  assert.equal(new Set([...first.items, ...second.items, ...third.items].map(({ id }) => id)).size, 45);
  for (const { args } of client.calls) {
    assert.equal(args.p_limit, 20);
    assert.equal(args.p_include_hidden, true, "marcadas ocultas também ficam acessíveis");
    assert.equal(Object.hasOwn(args, "p_user_id"), false);
  }
});

test("desmarcar persiste apenas para a conta atual sem alterar ocultação", async () => {
  const makeMarked = () => question("compartilhada", [], { preference: { hidden: true, marked_for_review: true } });
  const store = { a: [makeMarked()], b: [makeMarked()] };
  const client = accountClient("a", store);
  await removeReviewMark(client, "compartilhada");
  assert.equal((await loadReviewPage(client)).items.length, 0);
  assert.equal((await loadReviewPage(accountClient("b", store))).items.length, 1);
  assert.equal(store.a[0].preference.hidden, true);
  assert.deepEqual(client.calls[0], { name: "set_question_preference", args: { p_question_id: "compartilhada", p_marked_for_review: false, p_hidden: null, p_hidden_reason: null } });
});

test("conta atual não consegue desmarcar questão disponível só na outra conta", async () => {
  const store = { a: [], b: [question("outra", [], { preference: { marked_for_review: true } })] };
  await assert.rejects(removeReviewMark(accountClient("a", store), "outra"), /Não foi possível desmarcar/);
  assert.equal(store.b[0].preference.marked_for_review, true);
});

test("erros de RPC não revelam dados internos e não confirmam desmarcação", async () => {
  const failing = { rpc: async () => ({ data: null, error: { message: "segredo interno" } }) };
  await assert.rejects(loadReviewPage(failing), { message: "Não foi possível carregar as questões para revisão. Tente novamente." });
  await assert.rejects(removeReviewMark(failing, "1"), { message: "Não foi possível desmarcar a questão. Tente novamente." });
  await assert.rejects(removeReviewMark({ rpc: async () => ({ data: { marked_for_review: true }, error: null }) }, "1"), /Não foi possível desmarcar/);
});

test("cursor que não avança gera erro em vez de ocultar páginas restantes", async () => {
  await assert.rejects(loadReviewPage({ rpc: async () => ({ data: { items: [], next_cursor: "cursor" }, error: null }) }, "cursor"), /Não foi possível carregar/);
});

test("rota exige acesso e cliente integra resolução, vazio, erros e remoção confirmada", async () => {
  const [page, client] = await Promise.all([
    readFile(new URL("../src/app/dashboard/questoes/revisar/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/app/dashboard/questoes/revisar/review-questions-client.tsx", import.meta.url), "utf8"),
  ]);
  assert.ok(page.indexOf("await requireContentAccess()") < page.indexOf("await loadReviewPage(supabase)"));
  assert.match(client, /<QuestionCard/);
  assert.match(client, /onReviewChange=/);
  assert.match(client, /Nenhuma questão marcada para revisar/);
  assert.match(client, /Carregar mais questões marcadas/);
  assert.match(client, /role="alert"/);
  assert.match(client, /await removeReviewMark\(createClient\(\), questionId\);\s*removeFromList\(questionId\)/);
  assert.doesNotMatch(client + page, /dangerouslySetInnerHTML|innerHTML|\.from\(/);
});
