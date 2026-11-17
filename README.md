# Simulador de Pacotes de Manutenção (esqueleto)

Esqueleto baseado na arquitetura do `Workspace_SimuladorV1.1`: a jornada é a mesma, mas marcas, dados e identidade visual ficam em arquivos próprios para trocar.

Site estático: HTML, JavaScript puro e Tailwind via CDN. Não tem build nem dependências.

## Jornada

1. Escolher **mês de referência** → **marca** (`Citroën` ou `Peugeot`) → **modelo/ano** → **quantidade de revisões** (2, 3, 4 ou 5, conforme disponível na tabela).
2. Como os valores na tabela já são fechados, o **preço do pacote** e o parcelamento em **12× sem juros** aparecem imediatamente ao selecionar (sem botão "Calcular" e sem etapa de "revisão inicial").
3. **Salvar lead**: concessionária, nome, telefone, CPF/CNPJ e e-mail (opcional) → `localStorage` + Google Sheets (Apps Script).

## Estrutura

```
docs/                       Site publicado (GitHub Pages lê desta pasta)
├── index.html              Página única (sem textos de marca fixos)
└── assets/
    ├── css/style.css       Estilo; cores vêm de variáveis CSS
    ├── img/
    │   ├── logo.png        (adicionar) logo do cabeçalho
    │   ├── favicon.png     (adicionar)
    │   └── models/         Fotos: <marca>-<modelo>.webp
    └── js/
        ├── config.js       ★ Identidade: nome do produto, textos, cores, regras, URL da planilha
        ├── data.js         ★ Tabelas de preço por mês (PRICE_TABLES)
        ├── dealerships.js  ★ Concessionárias por marca
        ├── simulation.js   Seleção, cálculo e lista de pacotes
        ├── sheets.js       Envio da cotação para a planilha
        └── app.js          Branding, modal de lead, validações e avisos
google-apps-script/
└── Code.gs                 Script que grava as cotações na planilha
```

★ = arquivos que você edita para a nova marca. Os demais são o "motor" e não precisam mudar.

## Checklist para colocar no ar

- [ ] `config.js`: `productName`, `pageTitle`, textos, `benefits`, `colors`, `launchDate`, `localStorageKey`
- [ ] `data.js`: tabelas de preço (o campo `brand` precisa bater com `dealerships.js`)
- [ ] `dealerships.js`: concessionárias por marca
- [ ] `assets/img/logo.png`, `favicon.png` e fotos em `assets/img/models/`
- [ ] Planilha + Apps Script publicados e URL em `APP_CONFIG.googleSheetsUrl`

## Rodar localmente

```
cd docs
python -m http.server 8000
```

Acesse http://localhost:8000.

## Nova tabela de preços (todo mês)

A tabela vem da planilha `dados/PrecosApp.xlsx` (colunas: Modelo | Marca | Modelo carro | Ano Modelo | 2 | 3 | 4 | 5).
As colunas numéricas são o **preço fechado do pacote** com N revisões; `-` = pacote não disponível.

```
python tools/import_precos.py dados/PrecosApp.xlsx 2026-12 "Dezembro/2026"
```

O script gera `docs/assets/js/data.js`, coloca o mês novo no topo e mantém os anteriores
(o app mostra só os `APP_CONFIG.visibleMonths` primeiros). Requer `pip install openpyxl`.

Formato gerado por carro:

```js
{ "id": "citroen_01", "brand": "Citroën", "model": "Basalt", "name": "BASALT 1.0 MY26",
  "year": "25/26 - 26/26", "packages": { "2": 1791, "3": 2541, "4": 4334, "5": 5084 } }
```

> Os preços em `packages` já são valores fechados por quantidade de revisões, exibidos direto na tela ao selecionar o modelo e a quantidade.

## Fotos dos modelos

`assets/img/models/<marca>-<modelo>.webp`, em minúsculas, sem acento, com hífen no lugar de espaços (ex.: `marcaa-modelo-1.webp`). Se a foto não existir, o card aparece sem imagem.

## Planilha (Google Apps Script)

1. Na planilha: **Extensões → Apps Script**, cole `google-apps-script/Code.gs`.
2. **Implantar → Nova implantação → App da Web** (*Executar como: Eu*, *Quem pode acessar: Qualquer pessoa*).
3. Copie a URL `/exec` para `APP_CONFIG.googleSheetsUrl`.

Ao alterar o `Code.gs`, publique uma **nova versão** da implantação.

## Segurança e LGPD

- O formulário coleta dados pessoais (nome, telefone, e-mail, CPF/CNPJ). Restrinja o acesso à planilha.
- A URL do Apps Script fica visível no site; se vazar, gere nova implantação.
- Cotações também ficam no `localStorage` (chave em `APP_CONFIG.localStorageKey`).
