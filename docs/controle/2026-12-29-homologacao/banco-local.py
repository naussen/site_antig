"""Teste descartável do esquema em PostgreSQL nativo. Sem acesso a projeto remoto."""
import os
from pathlib import Path
import secrets
import socket
import subprocess
import tempfile

from preparar_servicos import schema_files

BOOTSTRAP = """
create role anon nologin;
create role authenticated nologin;
create role service_role nologin;
create schema auth;
create schema storage;
create schema extensions;
create table auth.users (id uuid primary key, email text);
create table storage.buckets (id text primary key, name text, public boolean,
 file_size_limit bigint, allowed_mime_types text[]);
create table storage.objects (id uuid primary key, bucket_id text, name text);
alter table storage.objects enable row level security;
create function storage.foldername(text) returns text[] language sql immutable
 as $$select (string_to_array($1,'/'))[1:array_length(string_to_array($1,'/'),1)-1]$$;
create function auth.uid() returns uuid language sql stable as $$
 select case when session_user ~ '^aluno[0-9]{3}$'
 then ('00000000-0000-4000-8000-' || lpad(right(session_user,3),12,'0'))::uuid end
$$;
create function auth.jwt() returns jsonb language sql stable as $$
 select jsonb_build_object('sub',auth.uid()) $$;
grant usage on schema auth, storage, extensions to authenticated, anon, service_role;
alter database postgres set search_path=public,extensions;
"""


def run(root):
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = str(sock.getsockname()[1])
    env = {k: v for k, v in os.environ.items() if not k.startswith("PG")}
    env.update(PGHOST="127.0.0.1", PGPORT=port, PGDATABASE="postgres",
               PGUSER="postgres", PGPASSWORD=secrets.token_hex(32), PGCLIENTENCODING="UTF8")

    def pg(*args):
        subprocess.run(args, cwd=root, env=env, check=True, stdin=subprocess.DEVNULL,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    def sql(statement, user=None, password=None):
        config = env if not user else dict(env, PGUSER=user, PGPASSWORD=password)
        result = subprocess.run(["psql", "-XAtq", "-v", "ON_ERROR_STOP=1"], cwd=root, env=config,
                                input=statement, encoding="utf-8", capture_output=True)
        if result.returncode:
            raise RuntimeError(result.stderr.splitlines()[-5:])
        return result.stdout.strip()

    init = root / "init.tmp"
    init.write_text(env["PGPASSWORD"], encoding="ascii")
    pg("initdb", "-D", "data", "--pwfile", init, "-U", "postgres", "-A", "scram-sha-256",
       "--no-locale", "-E", "UTF8")
    init.unlink()
    pg("pg_ctl", "-D", "data", "-l", "server.log", "-o", f"-h 127.0.0.1 -p {port}", "-w", "start")
    try:
        sql(BOOTSTRAP)
        for name, script in schema_files():
            try:
                sql("begin;\n" + script + "\ncommit;")
            except RuntimeError:
                print(name)
                raise
        print("Esquema de ensaio montado até 056.")
        sql("""
            insert into auth.users(id,email)
            select ('00000000-0000-4000-8000-' || lpad(i::text,12,'0'))::uuid,
                'aluno' || i || '@example.test' from generate_series(1,500) i;
            insert into public.user_entitlements(user_id,provider,provider_subscription_id,status)
            select id,'mercado_pago','homolog-' || id::text,
              case when email='aluno3@example.test' then 'expired' else 'active' end from auth.users;
            insert into public.topics(topic_id,title,discipline) values ('homolog','Estudo','Teste');
            insert into public.sections(section_id,content_unit_id,stable_key,topic_id,title)
            values ('homolog-sec-01','c3000000-0000-0000-0000-000000000003','homolog-sec-01','homolog','Leitura');
        """)
        accounts = {}
        for i in (1,2,3):
            user = f"aluno{i:03d}"
            password = secrets.token_hex(32)
            accounts[user] = password
            sql(f"create role {user} login password '{password}' in role authenticated")
        for user in ("aluno001","aluno002"):
            sql(f"""
                insert into public.user_notes(user_id,section_id,content_unit_id,content)
                values(auth.uid(),'homolog-sec-01','c3000000-0000-0000-0000-000000000003','nota-{user}');
                insert into public.user_progress(user_id,section_id,content_unit_id,completed)
                values(auth.uid(),'homolog-sec-01','c3000000-0000-0000-0000-000000000003',true);
            """,user,accounts[user])
        for user, password in accounts.items():
            seen = sql("select count(*) from public.sections; select content from public.user_notes; select count(*) from public.user_progress where completed;",user,password)
            expected = "0\n0" if user == "aluno003" else f"1\nnota-{user}\n1"
            if seen != expected:
                raise RuntimeError(f"Resultado inesperado em {user}: {seen}")
        print("500 identidades, dois logins com releitura isolada, um expirado sem acesso à seção.")
    finally:
        pg("pg_ctl", "-D", "data", "-m", "fast", "-w", "stop")


if __name__ == "__main__":
    with tempfile.TemporaryDirectory(prefix="pro-homologacao-") as folder:
        run(Path(folder))
