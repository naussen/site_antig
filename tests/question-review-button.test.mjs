import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = await readFile(new URL("../src/app/dashboard/questoes/question-card.tsx", import.meta.url), "utf8");
const body = source.match(/const updatePreference = async \(action: "hide" \| "review"\) => \{([\s\S]*?)\n  \};/)[1];
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

function harness(rpc, marked = false) {
  const events = [];
  const dependencies = {
    loading: false,
    preferenceInFlight: { current: false },
    question: { id: "question-1" },
    markedForReview: marked,
    createClient: () => ({ rpc }),
    setLoading: (value) => events.push(["loading", value]),
    setSavingReview: (value) => events.push(["saving", value]),
    onBusyChange: (value) => events.push(["busy", value]),
    setError: (value) => events.push(["error", value]),
    setReviewStatus: (value) => events.push(["status", value]),
    setMarkedForReview: (value) => events.push(["marked", value]),
    onReviewChange: (value) => events.push(["confirmed", value]),
    onHidden: async () => events.push(["hidden"]),
  };
  const handler = new AsyncFunction(...Object.keys(dependencies), "action", body);
  return { events, run: (action = "review") => handler(...Object.values(dependencies), action) };
}

test("REVISAR! expõe estado pressionado, salvamento e área de toque acessível", () => {
  assert.match(source, /aria-pressed=\{markedForReview\}/);
  assert.match(source, /aria-busy=\{savingReview\}/);
  assert.match(source, /min-h-11[\s\S]*?<span>REVISAR!<\/span>/);
  assert.match(source, /"Salvando…" : markedForReview \? "Marcada" : "Não marcada"/);
  assert.match(source, /<p role="status"[^\n]*\{reviewStatus\}/);
});

for (const previous of [false, true]) {
  test(`revisão ${previous ? "desmarca" : "marca"} somente após confirmação do servidor`, async () => {
    let resolve;
    const pending = new Promise((done) => { resolve = done; });
    const state = harness((name, args) => {
      assert.equal(name, "set_question_preference");
      assert.equal(args.p_question_id, "question-1");
      assert.equal(args.p_marked_for_review, !previous);
      assert.equal(args.p_hidden, null);
      return pending;
    }, previous);
    const request = state.run();
    assert.equal(state.events.some(([name]) => name === "marked" || name === "confirmed"), false);
    resolve({ data: { marked_for_review: !previous }, error: null });
    await request;
    assert.deepEqual(state.events.filter(([name]) => name === "marked" || name === "confirmed"), [["marked", !previous], ["confirmed", !previous]]);
    assert.deepEqual(state.events.at(-1), ["busy", false]);
  });
}

test("cliques repetidos aguardam a mesma atualização", async () => {
  let calls = 0;
  let resolve;
  const state = harness(() => {
    calls++;
    return new Promise((done) => { resolve = done; });
  });
  const request = state.run();
  await state.run();
  assert.equal(calls, 1);
  resolve({ data: { marked_for_review: true }, error: null });
  await request;
});

for (const result of [{ error: new Error("indisponível"), data: null }, { error: null, data: null }, { error: null, data: { marked_for_review: "true" } }]) {
  test("falha mantém marca anterior e libera nova tentativa", async () => {
    const state = harness(async () => result, true);
    await state.run();
    await state.run();
    assert.equal(state.events.some(([name]) => name === "marked" || name === "confirmed"), false);
    assert.equal(state.events.filter(([name, value]) => name === "error" && value).length, 2);
    assert.deepEqual(state.events.at(-1), ["busy", false]);
  });
}

test("ocultar mantém fluxo distinto e não emite confirmação de revisão", async () => {
  const state = harness(async (name, args) => {
    assert.equal(args.p_hidden, true);
    assert.equal(args.p_marked_for_review, null);
    return { data: {}, error: null };
  });
  await state.run("hide");
  assert.equal(state.events.some(([name]) => name === "hidden"), true);
  assert.equal(state.events.some(([name]) => name === "confirmed"), false);
});

test("resposta confirmada é entregue ao consumidor preservando idempotência", () => {
  assert.match(source, /onAnswered: \(answer: QuestionAnswerResult\) => void/);
  assert.match(source, /if \(requestError\) throw requestError;[\s\S]*const confirmedAnswer = data as QuestionAnswerResult;\s*setAnswer\(confirmedAnswer\);\s*onAnswered\(confirmedAnswer\)/);
  assert.match(source, /p_submission_id: submission.id/);
  assert.match(source, /onReviewChange\?: \(marked: boolean\) => void/);
});
