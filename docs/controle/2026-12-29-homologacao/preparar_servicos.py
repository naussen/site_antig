"""Prepara um projeto Supabase local novo, sem link remoto e sem dados de alunos."""
from pathlib import Path
import shutil
import tomllib

ROOT = Path(__file__).resolve().parents[3]
TARGET = Path("C:/PRO/homologacao-t10-t11/servicos/supabase")
CONFIG = """
project_id = "pro-estudo-t10-t11"
[api]
enabled = true
port = 57321
schemas = ["public", "graphql_public"]
extra_search_path = ["public", "extensions"]
max_rows = 1000
[db]
port = 57322
shadow_port = 57320
major_version = 17
[db.seed]
enabled = false
[studio]
enabled = true
port = 57323
api_url = "http://127.0.0.1"
[local_smtp]
enabled = true
port = 57324
[auth]
enabled = true
site_url = "http://127.0.0.1:3210"
additional_redirect_urls = [
 "http://127.0.0.1:3210/resumos/auth/callback",
 "http://127.0.0.1:3210/legis/auth/callback"
]
[storage]
enabled = true
[analytics]
enabled = false
[edge_runtime]
enabled = false
"""


def schema_files():
    files = sorted((ROOT / "supabase" / "migrations").glob("*.sql"))
    if [f.name[:3] for f in files] != [f"{i:03d}" for i in range(1, 57)]:
        raise RuntimeError("Revisar o histórico de migrações antes de preparar a base.")
    for file in files:
        number = file.name[:3]
        # Apenas dados de provas históricas. A função de 046 foi substituída por 050/051.
        if number in {"039", "042", "046", "048", "049"}:
            continue
        script = file.read_text("utf-8-sig")
        if number == "040":
            marker = "CREATE OR REPLACE FUNCTION public.list_questions_filtered("
            script = script[script.index(marker):]
        yield file.name, script


if __name__ == "__main__":
    tomllib.loads(CONFIG)
    bundle = list(schema_files())
    TARGET.mkdir(parents=True, exist_ok=False)
    (TARGET / "config.toml").write_text(CONFIG, encoding="utf-8")
    (TARGET / "migrations").mkdir()
    for name, script in bundle:
        (TARGET / "migrations" / name).write_text(script, encoding="utf-8")
    shutil.copytree(ROOT / "supabase" / "tests", TARGET / "tests")
    print(len(bundle), "arquivos SQL locais preparados")
