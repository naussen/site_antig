import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";

const migration = await readFile("supabase/migrations/059_link_questions_to_exam_notebooks.sql", "utf8");
const uuid = (suffix) => `00000000-0000-4000-8000-${String(suffix).padStart(12, "0")}`;
const [a, b, withoutAccess, shared, other, draft, blue, green] = Array.from({ length: 8 }, (_, n) => uuid(n + 1));

test("PostgreSQL restringe o catálogo, respeita ocultação por conta e mantém o ID e o histórico da questão", async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  await db.exec(`
    create role anon;
    create role authenticated;
    create schema auth;
    create schema private;
    create function auth.uid() returns uuid language sql stable
      as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    create function private.has_active_content_access() returns boolean language sql stable
      as $$ select auth.uid() in ('${a}', '${b}') $$;
    create table public.questions (id uuid primary key, status text not null);
    create table public.user_question_preferences (
      user_id uuid not null, question_id uuid not null references public.questions(id),
      hidden_at timestamptz, marked_for_review_at timestamptz,
      primary key (user_id, question_id)
    );
    create table public.user_question_attempts (
      user_id uuid not null, question_id uuid not null references public.questions(id),
      is_correct boolean not null
    );
    insert into public.questions values ('${shared}', 'published'), ('${other}', 'published'), ('${draft}', 'draft');
    insert into public.user_question_preferences values ('${a}', '${shared}', now(), now());
    insert into public.user_question_attempts values ('${a}', '${shared}', false), ('${b}', '${shared}', true);
  `);
  const attempts = () => db.query("select * from public.user_question_attempts order by user_id");
  const preferences = () => db.query("select * from public.user_question_preferences");
  const before = [await attempts(), await preferences()];
  await db.exec(migration);
  await db.exec(`
    insert into public.question_exam_notebooks (id, source_key, institution, notebook_label)
    values ('${blue}', 'official:blue', 'Tribunal', 'Azul'),
           ('${green}', 'official:green', 'Tribunal', 'Verde');
    insert into public.question_exam_occurrences (id, notebook_id, question_id, question_number)
    values ('${uuid(20)}', '${blue}', '${shared}', 12),
           ('${uuid(21)}', '${green}', '${shared}', 2),
           ('${uuid(22)}', '${green}', '${other}', 5),
           ('${uuid(23)}', '${blue}', '${draft}', 9);
  `);
  assert.deepEqual([await attempts(), await preferences()], before);

  const link = (book, question, number) => db.query(`
    insert into public.question_exam_occurrences (notebook_id, question_id, question_number)
    values ($1, $2, $3)`, [book, question, number]);
  await assert.rejects(link(blue, other, 12), { code: "23505" });
  await assert.rejects(link(blue, shared, 3), { code: "23505" });
  await assert.rejects(link(blue, other, 0), { code: "23514" });
  await assert.rejects(link(blue, uuid(999), 3), { code: "23503" });
  await assert.rejects(link(uuid(999), shared, 3), { code: "23503" });

  const catalog = async (after = null, notebook = null) => (await db.query(`
    select occurrence_id, notebook_id, question_id, question_number
    from public.list_question_exam_occurrences($1, $2)`, [after, notebook])).rows;
  await db.exec("set role anon");
  await assert.rejects(catalog(), { code: "42501" });
  await db.exec("set role authenticated");
  await assert.rejects(catalog(), { code: "42501" });
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [withoutAccess]);
  await assert.rejects(catalog(), { code: "42501" });

  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [a]);
  await assert.rejects(db.query("select * from public.question_exam_notebooks"), { code: "42501" });
  await assert.rejects(db.query("select * from public.question_exam_occurrences"), { code: "42501" });
  await assert.rejects(link(blue, other, 4), { code: "42501" });
  assert.deepEqual((await catalog()).map((row) => row.question_id), [other]);
  assert.deepEqual(await catalog(null, blue), []);

  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [b]);
  assert.deepEqual((await catalog()).map((row) => [row.notebook_id, row.question_id, row.question_number]),
    [[blue, shared, 12], [green, shared, 2], [green, other, 5]]);
  assert.deepEqual((await catalog(null, blue)).map((row) => row.question_number), [12]);
  assert.deepEqual((await catalog(uuid(21), green)).map((row) => row.question_number), [5]);
});
