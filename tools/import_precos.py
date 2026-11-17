"""Gera docs/assets/js/data.js a partir da planilha de preços (PreçosApp.xlsx).

Formato esperado (1ª aba):
  Modelo | Marca | Modelo carro | Ano Modelo | 2 | 3 | 4 | 5 ...
  - "Modelo"       -> nome da versão exibido no select
  - "Marca"        -> marca (precisa bater com dealerships.js)
  - "Modelo carro" -> agrupador do select e nome da foto
  - colunas numéricas -> preço FECHADO do pacote com N revisões ("-" = não disponível)

Uso:
  python tools/import_precos.py <planilha.xlsx> <AAAA-MM> "<Mês/AAAA>"
  ex.: python tools/import_precos.py PreçosApp.xlsx 2026-11 "Novembro/2026"

O mês importado entra no TOPO de PRICE_TABLES; os meses já existentes em
data.js são mantidos (o app mostra só os APP_CONFIG.visibleMonths primeiros).
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
DATA_JS = ROOT / "docs" / "assets" / "js" / "data.js"


def slug(value):
    value = unicodedata.normalize("NFD", str(value))
    value = "".join(c for c in value if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "_", value.lower()).strip("_")


def parse_price(value):
    if value is None:
        return None
    if isinstance(value, (int, float)):
        return round(float(value), 2)
    digits = re.sub(r"[^\d,]", "", str(value)).replace(",", ".")
    return round(float(digits), 2) if digits else None


def read_cars(xlsx_path):
    ws = openpyxl.load_workbook(xlsx_path, data_only=True).active
    rows = list(ws.iter_rows(values_only=True))
    header = [str(h).strip() if h is not None else "" for h in rows[0]]
    package_cols = [(i, int(h)) for i, h in enumerate(header) if h.isdigit()]

    cars, counters = [], {}
    for row in rows[1:]:
        if not row or not row[0]:
            continue
        name, brand, model, year = (str(v).strip() if v is not None else "" for v in row[:4])
        packages = {}
        for col, qty in package_cols:
            price = parse_price(row[col])
            if price:
                packages[str(qty)] = int(price) if price.is_integer() else price
        if not packages:
            continue
        key = slug(brand)
        counters[key] = counters.get(key, 0) + 1
        cars.append({
            "id": f"{key}_{counters[key]:02d}",
            "brand": brand,
            "model": model,
            "name": name,
            "year": year,
            "packages": packages,
        })
    return cars


def existing_months():
    """Mantém os meses que já estão em data.js (entre os marcadores)."""
    if not DATA_JS.exists():
        return []
    text = DATA_JS.read_text(encoding="utf-8")
    match = re.search(r"// <months>\n(.*?)// </months>", text, re.S)
    if not match:
        return []
    return re.findall(r"  // month:(\S+)\n(.*?)(?=  // month:|\Z)", match.group(1), re.S)


def render_month(key, label, cars):
    lines = [f"  // month:{key}", "  {", f'    key: "{key}",', f'    label: "{label}",', "    cars: ["]
    lines.append(",\n".join("      " + json.dumps(c, ensure_ascii=False) for c in cars))
    lines += ["    ]", "  },", ""]
    return "\n".join(lines)


def main():
    if len(sys.argv) != 4:
        print(__doc__)
        sys.exit(1)
    xlsx, key, label = sys.argv[1:]
    cars = read_cars(xlsx)

    months = [render_month(key, label, cars)]
    for old_key, body in existing_months():
        if old_key != key:
            months.append(f"  // month:{old_key}\n{body}")

    DATA_JS.write_text(
        "// GERADO por tools/import_precos.py — não edite à mão os blocos de mês.\n"
        "//\n"
        "// Cada carro tem `packages`: preço FECHADO do pacote por quantidade de revisões\n"
        '// (ex.: {"2": 1791, "3": 2541}). Quantidades ausentes não são oferecidas.\n'
        "// Também é aceito o formato antigo `revisions: [preço 1ª, 2ª, ...]` (soma por revisão).\n"
        "const PRICE_TABLES = [\n"
        "// <months>\n"
        + "".join(months)
        + "// </months>\n"
        "];\n\n"
        "// Base do mês selecionado (padrão: mês atual).\n"
        "let PRICE_DATABASE = PRICE_TABLES[0].cars;\n",
        encoding="utf-8",
    )
    brands = sorted({c["brand"] for c in cars})
    print(f"{len(cars)} veículos importados para {label} ({', '.join(brands)}) -> {DATA_JS}")


if __name__ == "__main__":
    main()
