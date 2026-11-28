import copy
import json
import os

FOLDER = os.path.dirname(os.path.abspath(__file__))
V1_SECOES = os.path.join(
    FOLDER, "..", "tributos-05-06-20261128-v1", "secoes-revisadas.json"
)

with open(V1_SECOES, "r", encoding="utf-8") as f:
    v1_rows = json.load(f)

sec06 = copy.deepcopy(
    next(
        r
        for r in v1_rows
        if r["section_id"] == "tributos-incidentes-no-comercio-exterior-sec-06"
    )
)

OLD_NOVENTENA_BODY = (
    "  3. **Atenção em prova — Anterioridade Nonagesimal (90 dias):** a exceção constitucional do "
    "art. 177, § 4º, I, *b*, afasta apenas o art. 150, III, *b* (anterioridade anual), "
    "**NÃO afastando a anterioridade nonagesimal das contribuições** no restabelecimento ou majoração "
    "de alíquotas (CF, art. 195, § 6º, e art. 150, III, *c*)."
)

NEW_NOVENTENA_BODY = (
    "  3. **Atenção em prova — Anterioridade Nonagesimal (90 dias):** a exceção constitucional do "
    "art. 177, § 4º, I, *b*, afasta apenas o art. 150, III, *b* (anterioridade anual), "
    "**NÃO afastando a anterioridade nonagesimal (noventena)** no restabelecimento ou majoração "
    "de alíquotas (**CF, arts. 149, *caput*, e 150, III, *c*** — *atenção:* não invocar o "
    "art. 195, § 6º, que rege especificamente as contribuições sociais da seguridade social)."
)

OLD_GAS_BODY = (
    "* **IV —** financiamento temporário do auxílio-gás às famílias de baixa renda "
    "(incluído pela Lei nº 14.237, de `19/11/2021`, com vigência de 5 anos);"
)

NEW_GAS_BODY = (
    "* **IV —** financiamento do auxílio destinado a mitigar o efeito do preço do GLP sobre o "
    "orçamento das famílias de baixa renda (Lei nº 10.336/2001, art. 1º, § 1º, IV, incluído pela "
    "Lei nº 14.237, de `19/11/2021` — reestruturado como **Auxílio Gás do Povo** pela "
    "**Lei nº 15.348, de 13/02/2026**, conversão da MP nº 1.313/2025, e com vigência da Lei nº "
    "14.237/2021 prorrogada **até `19/11/2031`** pelo seu art. 8º na redação da "
    "**MP nº 1.400, de 06/11/2026**, em vigor com força de lei e em tramitação no Congresso Nacional);"
)

OLD_CALLOUT_1 = (
    "Na CIDE-Combustíveis, a redução ou o restabelecimento de alíquotas pelo Executivo excepciona a "
    "legalidade estrita e a anterioridade **anual**, mas **respeita a noventena (90 dias)** no "
    "restabelecimento/aumento (CF, arts. 177, § 4º, I, 'b', e 195, § 6º). Na Taxa Siscomex, o "
    "Executivo só pode atualizar valores até o limite de índices oficiais de correção monetária "
    "(STF, Tema 1.085; R$ 115,67 por DI + até R$ 38,56 por adição)."
)

NEW_CALLOUT_1 = (
    "Na CIDE-Combustíveis, a redução ou o restabelecimento de alíquotas pelo Executivo excepciona a "
    "legalidade estrita e a anterioridade **anual** (CF, art. 177, § 4º, I, 'b'), mas **respeita a "
    "noventena (90 dias)** no restabelecimento/aumento por força dos **arts. 149, caput, e 150, III, "
    "'c', da CF** (distinta do art. 195, § 6º, próprio da seguridade social). Na Taxa Siscomex, o "
    "Executivo só pode atualizar valores até o limite de índices oficiais de correção monetária "
    "(STF, Tema 1.085; R$ 115,67 por DI + até R$ 38,56 por adição)."
)

md = sec06["content_markdown"]
assert md.count(OLD_NOVENTENA_BODY) == 1, "Target OLD_NOVENTENA_BODY not found uniquely"
assert md.count(OLD_GAS_BODY) == 1, "Target OLD_GAS_BODY not found uniquely"
assert sec06["callouts"][1]["text"] == OLD_CALLOUT_1, "Target OLD_CALLOUT_1 mismatch"

md = md.replace(OLD_NOVENTENA_BODY, NEW_NOVENTENA_BODY, 1)
md = md.replace(OLD_GAS_BODY, NEW_GAS_BODY, 1)
sec06["content_markdown"] = md
sec06["callouts"][1]["text"] = NEW_CALLOUT_1

assert "\t" not in sec06["content_markdown"], "Unexpected tab in content_markdown"
assert "vigorará por 5" not in sec06["content_markdown"]
assert "vigência de 5 anos" not in sec06["content_markdown"]
assert "19/11/2031" in sec06["content_markdown"]
assert "150, III, 'c'" in sec06["callouts"][1]["text"]

out_path = os.path.join(FOLDER, "proposta.json")
with open(out_path, "w", encoding="utf-8", newline="\n") as f:
    json.dump([sec06], f, ensure_ascii=False, indent=2)
    f.write("\n")

print("Generated proposta.json for tributos-incidentes-no-comercio-exterior-sec-06.")
