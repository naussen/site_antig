import { brazilMobile, smsBody, verifySms } from "../src/lib/launch-sms.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

test("SMS, isolamento, bloqueios e expiração em banco local", async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  const a = "00000000-0000-4000-8000-000000000001";
  const b = "00000000-0000-4000-8000-000000000002";
  await db.exec(`
    create role anon; create role authenticated; create role service_role;
    create schema private; create schema auth;
    create table auth.users(id uuid primary key);
    insert into auth.users values ('${a}'), ('${b}');
    create function auth.uid() returns uuid language sql as $$select current_setting('test.uid')::uuid$$;
    create function auth.jwt() returns jsonb language sql as $$select '{}'::jsonb$$;
    create table public.payment_access_blocks(user_id uuid, active boolean);
    create table public.user_entitlements(user_id uuid, status text, access_until timestamptz);
    set test.uid = '${a}';
  `);
  await db.exec(await readFile("supabase/migrations/056_launch_trials.sql", "utf8"));
  const value = async (sql, args=[]) => (await db.query("select "+sql+" as v",args)).rows[0].v;
  const sid = "VE"+"d".repeat(32);
  const step = (action, id=a, google="a", phone="b", ref=null, verification=null) =>
    value("public.launch_sms_step($1,$2,$3,$4,$5,$6)",[action,id,google.repeat(64),phone.repeat(64),ref,verification]);
  const access = () => value("private.has_active_content_access()");
  await db.exec("set role authenticated");
  await assert.rejects(step("reserve"), /permission denied/);
  await assert.rejects(db.query("select * from private.launch_trials"), /permission denied/);
  await db.exec("reset role");
  assert.equal(await access(),false);
  const ref = await step("reserve");
  assert.equal(await step("reserve"),"limited");
  assert.equal(await step("sent",a,"a","b",ref,sid),"sent");
  assert.equal(await step("check",b,"c"),"expired");
  assert.equal(await step("approve",a,"a","b",null,sid),"expired");
  assert.equal(await step("check"),sid);
  assert.equal(await step("approve",a,"a","b",null,sid),"approved");
  assert.equal(await access(),true);
  assert.equal(await value("(select ends_at=started_at+interval '1 month' from private.launch_trials)"),true);
  assert.equal((await value("public.launch_trial_end()")).active,true);
  assert.equal(await step("reserve",b,"c"),"denied");
  assert.equal(await step("reserve",b,"a","c"),"denied");
  assert.equal(await step("reserve",a,"c","c"),"denied");
  await db.exec(`set test.uid = '${b}'`);
  assert.equal(await access(),false);
  assert.equal(await value("public.launch_trial_end()"),null);
  await db.exec(`set test.uid = '${a}'; insert into payment_access_blocks values ('${a}',true)`);
  assert.equal(await access(),false);
  await db.exec("update payment_access_blocks set active=false; update private.launch_trials set ends_at=now()");
  assert.equal(await access(),false);
  assert.equal(await step("reserve"),"denied");
  await db.exec(`insert into user_entitlements values ('${a}','active',null)`);
  assert.equal(await access(),true);
});

test("apenas celulares brasileiros e código de seis dígitos", () => {
  for (const input of ["+55 (11) 90000-0000","11900000000","5511900000000"]) {
    assert.equal(brazilMobile(input), "+5511900000000");
  }
  assert.equal(brazilMobile("55900000000"), "+5555900000000");
  for (const input of ["+14155552671","+351919999999","00912345678","1133332222","20900000000","11900000000x",null]) {
    assert.equal(brazilMobile(input), null);
  }
  assert.equal(smsBody.safeParse({phone:"11900000000", code:"012345"}).success,true);
  assert.equal(smsBody.safeParse({phone:"11900000000", channel:"call"}).success,false);
  assert.equal(smsBody.safeParse({phone:"11900000000", code:"12345x"}).success,false);
});

test("provedor simulado exige SMS aprovado para o mesmo destino e verificação", async t => {
  const phone = "+5511900000000";
  const sid = "VE"+"a".repeat(32);
  const config = { service:"simulado" };
  const result = { sid, channel:"sms", service_sid:config.service, to:phone, status:"pending" };
  const mock = t.mock.method(globalThis,"fetch",async () => Response.json(result));
  assert.equal(await verifySms(config, phone),sid);
  assert.equal(mock.mock.calls[0].arguments[1].body.get("Channel"),"sms");
  const check = {sid,code:"012345"};
  assert.equal(await verifySms(config,phone,check),"invalid");
  result.status="approved";
  assert.equal(await verifySms(config,phone,check),"approved");
  assert.equal(await verifySms(config,phone,{...check,sid:"other"}),"invalid");
  assert.equal(await verifySms(config,"other",check),"invalid");
  result.channel="call";
  assert.equal(await verifySms(config,phone,check),"invalid");
});
