"""Calibração SQL local da T11. Requer Windows e binários PostgreSQL no PATH."""
import ctypes
import json
import math
import os
import secrets
import socket
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

BASE = Path(__file__).resolve().parent
NAMES = ["resumos", "questoes", "legis", "gravacao", "planner"]
QUERIES = [
    "select corpo from secao where topico=:topic;",
    "select id,corpo from questao where id>=:q order by id limit 20;",
    "select corpo from fragmento where lei=:law order by seq limit 50;",
    "insert into nota(aluno,corpo) values(:student,repeat('nota sintetica ',20));",
    "select id,corpo from nota where aluno=:student order by id desc limit 10;",
]


def host_times():
    values = [ctypes.c_uint64() for _ in range(3)]
    if not ctypes.windll.kernel32.GetSystemTimes(*(ctypes.byref(v) for v in values)):
        raise OSError("GetSystemTimes")
    idle, kernel, user = [v.value for v in values]
    return idle, kernel + user


def run(root):
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = str(sock.getsockname()[1])
    env = {k: v for k, v in os.environ.items() if not k.startswith("PG")}
    env.update(PGHOST="127.0.0.1", PGPORT=port, PGDATABASE="postgres",
               PGUSER="t11_local", PGPASSWORD=secrets.token_hex(24), LC_ALL="C")

    def command(*args, sql=None):
        if args[0] == "pg_ctl":
            subprocess.run(args, cwd=root, env=env, stdin=subprocess.DEVNULL,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
            return ""
        return subprocess.run(args, cwd=root, env=env, input=sql, encoding="utf-8",
                              capture_output=True, check=True).stdout

    def query(sql):
        return command("psql", "-XAtq", "-v", "ON_ERROR_STOP=1", sql=sql).strip()

    cluster = root / "pg"
    password = root / "init.tmp"
    password.write_text(env["PGPASSWORD"], encoding="ascii")
    command("initdb", "-D", cluster, "-U", env["PGUSER"], "--pwfile", password,
            "-A", "scram-sha-256", "--no-locale", "-E", "UTF8")
    password.unlink()
    command("pg_ctl", "-D", cluster, "-o", f"-h 127.0.0.1 -p {port} -c max_connections=125",
            "-l", root / "server.log", "-w", "start")
    try:
        topics = json.loads((BASE / "T01-ATUAL-EXTRATO-RESUMOS.json").read_text("utf-8-sig"))["items"]
        corpus = json.loads((BASE / "T01-ATUAL-EXTRATO-QUESTOES-LEGIS.json").read_text("utf-8-sig"))
        sections = [(i, int(s["text_length"])) for i,t in enumerate(topics, 1) for s in t["sections"]]
        laws = [int(law["fragments"]) for law in corpus["legis"]]
        questions = [int(q["statement_length"]) for q in corpus["questoes"]]
        def rows(items):
            return ",".join(f"({a},{b})" for a,b in items)
        query(f"""
          create table aluno as select i as id from generate_series(1,500) i;
          create table secao as select t as topico,left(repeat(md5(t::text),1+n/32),n) as corpo
            from (values {rows(sections)}) s(t,n);
          create index on secao(topico);
          create table questao as select i as id,left(repeat(md5(i::text),1+n/32),n) as corpo
            from (values {rows(enumerate(questions,1))}) q(i,n);
          create index on questao(id);
          create table fragmento as select lei,seq,repeat(md5(seq::text),8) as corpo
            from (values {rows(enumerate(laws,1))}) l(lei,n) cross join lateral generate_series(1,n) seq;
          create index on fragmento(lei,seq);
          create table nota(id bigint generated always as identity primary key,aluno int,corpo text);
          create index on nota(aluno,id);
          insert into nota(aluno,corpo) select aluno.id,'historico sintetico' from aluno,generate_series(1,20);
          analyze;
        """)
        if sys.argv[1:] == ["--especiais"]:
            largest = laws.index(max(laws)) + 1
            query("create table imagem as select i,decode(repeat(md5(i::text),8192),'hex') as bytes from generate_series(1,100) i")
            cases = [
                ("lei_integral", f"select seq,corpo from fragmento where lei={largest} order by seq;", 1, 12),
                ("busca_ampla", "select id from questao where corpo ilike '%ab%' order by id limit 50;", 1, 60),
                ("identidade_simulada", "select id from aluno where id=:student;", 1, 60),
                ("imagem_sql", "select bytes from imagem where i=1+(:student%100);", 1, 40),
                ("pico", "select corpo from fragmento where lei=1 order by seq limit 50;", 100, 3),
                ("copia_em_fundo", "select corpo from fragmento where lei=1 order by seq limit 50;", 25, 20),
            ]
            stats = []
            for tag,sql,clients,count in cases:
                script = root / (tag+".sql")
                script.write_text("\\set student random(1,500)\n"+sql, "ascii")
                backup = None
                if tag == "copia_em_fundo":
                    backup = subprocess.Popen(["pg_dump", "-Fc", "-f", root/"local.dump"],
                                              cwd=root, env=env)
                command("pgbench", "-n", "-l", f"--log-prefix={tag}", "-c", str(clients),
                        "-j", str(min(4, clients)), "-t", str(count), "-f", script)
                overlap_at_end = backup is not None and backup.poll() is None
                if backup is not None and backup.wait() != 0:
                    raise RuntimeError("Falha na cópia sintética")
                times = sorted(int(line.split()[2])/1000 for log in root.glob(tag+".*")
                               if log != script for line in log.read_text("ascii").splitlines())
                if len(times) != clients*count:
                    raise RuntimeError("Contagem incompleta")
                stats.append(dict(case=tag,clients=clients,n=len(times),
                                  p95_ms=times[math.ceil(.95*len(times))-1],
                                  backup_active_at_end=overlap_at_end))
            print(json.dumps(stats, indent=2))
            return
        sustained = sys.argv[1:] == ["--sustentado"]
        if sustained:
            query("""
                create table catalogo as
                select row_number() over(order by topico) as posicao, topico
                from (select distinct topico from secao) ativos;
                analyze catalogo;
            """)
            topic_count = int(query("select count(*) from catalogo"))
        else:
            topic_count = len(topics)
        scripts = []
        for i, sql in enumerate(QUERIES):
            if sustained and i == 0:
                sql = "select corpo from secao where topico=(select topico from catalogo where posicao=:topic);"
            script = root / f"j{i}.sql"
            script.write_text(
                f"\\set topic random(1,{topic_count})\n\\set q random(1,{len(questions)})\n"
                f"\\set law random(1,{len(laws)})\n\\set student random(1,500)\n" + sql, "ascii")
            scripts.extend(["-f", f"{script}@{[35,25,20,10,10][i]}"])
        results = []
        stages = [("aquecimento",5,10),("p25",25,60),("p50",50,60),("p100",100,60)]
        if sustained:
            stages = [("aquecimento", 10, 60), ("p25", 25, 1800), ("p50", 50, 1800),
                      ("p100", 100, 1800), ("sustentado", 50, 7200)]
        for tag, clients, seconds in stages:
            started = datetime.now(timezone.utc)
            before = int(query("select count(*) from nota"))
            idle0, total0 = host_times()
            output = command("pgbench", "-n", "-c", str(clients), "-j", "4", "-T", str(seconds),
                             "-R", str(clients / 4), "--random-seed=11500", "-l",
                             f"--log-prefix={tag}", *scripts)
            idle1, total1 = host_times()
            finished = datetime.now(timezone.utc)
            times = [[] for _ in NAMES]
            for log in root.glob(tag + ".*"):
                for line in log.read_text("ascii").splitlines():
                    cols = line.split()
                    times[int(cols[3])].append(int(cols[2]) / 1000)
            after = int(query("select count(*) from nota"))
            failed = next(line for line in output.splitlines() if "failed transactions:" in line)
            failed_count = int(failed.split(":")[1].split()[0])
            results.append(dict(stage=tag, clients=clients, seconds=seconds, failed=failed_count,
                start_utc=started.isoformat(), end_utc=finished.isoformat(),
                host_cpu_pct=round(100*(1-(idle1-idle0)/(total1-total0)),1),
                writes=len(times[3]), stored_delta=after-before,
                journeys={name:dict(n=len(vals),p95_ms=sorted(vals)[math.ceil(.95*len(vals))-1]
                                    if vals else None) for name,vals in zip(NAMES,times)}))
            if sustained:
                print(json.dumps(results[-1]), file=sys.stderr, flush=True)
        print(json.dumps(dict(version=query("select version()"), topics=topic_count,sections=len(sections),
              questions=len(questions),laws=len(laws),fragments=sum(laws),largest=max(laws),
              stages=results), indent=2))
    finally:
        command("pg_ctl", "-D", cluster, "-m", "fast", "-w", "stop")


if __name__ == "__main__":
    with tempfile.TemporaryDirectory(prefix="pro-t11-") as folder:
        run(Path(folder))
