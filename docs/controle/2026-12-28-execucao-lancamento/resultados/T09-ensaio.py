"""Ensaio parcial T09. Requer Python e binários PostgreSQL no PATH."""
import binascii
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import secrets
import shutil
import socket
import struct
import subprocess
import tempfile
import time
import zlib


def utc():
    return dt.datetime.now(dt.timezone.utc)


def png(pixel):
    def chunk(kind, data):
        return (struct.pack(">I", len(data)) + kind + data
                + struct.pack(">I", binascii.crc32(kind + data)))
    return (bytes.fromhex("89504e470d0a1a0a")
            + chunk(b"IHDR", struct.pack(">IIBBBBB", 1, 1, 8, 2, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(bytes([0, pixel, 0, 0])))
            + chunk(b"IEND", b""))


def main():
    root = Path(tempfile.mkdtemp(prefix="pro-t09-"))
    cluster = root / "cluster"
    # Somente credenciais efêmeras do destino. Ignorar configuração PG herdada.
    env = {k: v for k, v in os.environ.items() if not k.upper().startswith("PG")}
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    env.update(PGHOST="127.0.0.1", PGPORT=str(port), PGUSER="t09_operator",
               PGPASSWORD=secrets.token_hex(24), PGDATABASE="postgres",
               PGCLIENTENCODING="UTF8")

    def run(*args, stdin=None, user=None):
        cmd = [shutil.which(args[0]), *map(str, args[1:])]
        config = env if user is None else dict(env, PGUSER=user, PGPASSWORD=passwords[user])
        if args[0] == "pg_ctl":
            subprocess.run(cmd, env=config, check=True, stdin=subprocess.DEVNULL,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            return ""
        return subprocess.run(cmd, input=stdin, env=config, check=True,
                              capture_output=True, text=True, encoding="utf-8",
                              errors="replace").stdout.strip()

    def sql(db, query, user=None):
        return run("psql", "-XAt", "-v", "ON_ERROR_STOP=1", "-d", db,
                   "-f", "-", stdin=query, user=user)

    students = ("aluno_a", "aluno_b")
    passwords = {s: secrets.token_hex(24) for s in students}
    initpass = root / "init.tmp"
    initpass.write_text(env["PGPASSWORD"], encoding="ascii")
    run("initdb", "-D", cluster, "-U", env["PGUSER"], "--pwfile", initpass,
        "-A", "scram-sha-256", "--no-locale", "-E", "UTF8")
    initpass.unlink()
    run("pg_ctl", "-D", cluster, "-o", f"-h 127.0.0.1 -p {port}",
        "-l", root / "postgres.log", "-w", "start")
    try:
        run("createdb", "origem")
        kinds = ("identidade", "vinculo", "assinatura", "nota", "imagem",
                 "destaque", "tentativa", "progresso", "planner")
        objects = root / "origem"
        objects.mkdir()
        for i, s in enumerate(students):
            (objects / (s + ".png")).write_bytes(png(120 + i))
            sql("postgres", f"CREATE ROLE {s} LOGIN PASSWORD '{passwords[s]}';")
        sql("origem", """CREATE TABLE aluno(id text PRIMARY KEY);
            INSERT INTO aluno VALUES ('aluno_a'), ('aluno_b');
            CREATE TABLE estado(aluno text REFERENCES aluno(id), tipo text, valor text,
              ponto timestamptz DEFAULT clock_timestamp(), PRIMARY KEY(aluno,tipo));
            ALTER TABLE estado ENABLE ROW LEVEL SECURITY;
            CREATE POLICY proprio ON estado USING (aluno=current_user);
            GRANT SELECT, UPDATE(valor) ON estado TO aluno_a, aluno_b;""")
        for s in students:
            for k in kinds:
                value = {"imagem": s + ".png", "assinatura": "ativa",
                         "progresso": s + "-sec-02"}.get(k, s + "-" + k)
                sql("origem", f"INSERT INTO estado(aluno,tipo,valor) VALUES ('{s}','{k}','{value}');")
        archive = root / "copia"
        archive.mkdir()
        run("pg_dump", "-Fc", "-f", archive / "base.dump", "origem")
        shutil.copytree(objects, archive / "imagens")
        expected = sql("origem", "SELECT * FROM estado ORDER BY aluno,tipo;")
        for n in (1, 2):
            db = f"destino{n}"
            t0 = utc()
            start = time.monotonic()
            run("createdb", db)
            run("pg_restore", "--exit-on-error", "-d", db, archive / "base.dump")
            dest = root / db
            shutil.copytree(archive / "imagens", dest)
            restored = utc()
            assert sql(db, "SELECT * FROM estado ORDER BY aluno,tipo;") == expected
            point = dt.datetime.fromisoformat(sql(db, "SELECT max(ponto) FROM estado;"))
            hashes = []
            for s in students:
                other = next(x for x in students if x != s)
                assert sql(db, "SELECT count(*) FROM estado;", s) == "9"
                assert sql(db, f"SELECT count(*) FROM estado WHERE aluno='{other}';", s) == "0"
                assert sql(db, f"UPDATE estado SET valor='erro' WHERE aluno='{other}';", s) == "UPDATE 0"
                assert sql(db, "SELECT valor FROM estado WHERE tipo='progresso';", s) == s + "-sec-02"
                assert sql(db, "UPDATE estado SET valor='sec-03' WHERE tipo='progresso';", s) == "UPDATE 1"
                assert sql(db, "SELECT valor FROM estado WHERE tipo='progresso';", s) == "sec-03"
                name = sql(db, "SELECT valor FROM estado WHERE tipo='imagem';", s)
                data = (dest / name).read_bytes()
                assert data == (objects / name).read_bytes()
                hashes.append(hashlib.sha256(data).hexdigest())
            print(json.dumps(dict(destino=db, ponto=point.isoformat(), incidente=t0.isoformat(),
                  dados=restored.isoformat(), fim_parcial=utc().isoformat(), hashes=hashes,
                  idade_s=(t0-point).total_seconds(), parcial_s=round(time.monotonic()-start, 3))))
    finally:
        run("pg_ctl", "-D", cluster, "-m", "fast", "-w", "stop")
        shutil.rmtree(root)


if __name__ == "__main__":
    main()
