# API Tributação por NCM (Vercel)

Versão em Vercel do fluxo n8n `tributacao-ncm`, com as mesmas regras:

1. Valida a NCM (8 dígitos).
2. Procura na **lista de exceções** (`lib/excecoes.js`): imunes (410) e alíquota zero (200) da planilha
   "NCMs imunes e com alíquota zero - compra para revenda Lucro Real". Se achar, responde direto, sem ir ao portal.
3. Senão, consulta o portal da SVRS (`ClassificacaoTributariaNcm`) e fica com a primeira sugestão que não
   esteja em `TRATAR_COMO_REGRA_GERAL`, `FORA_DA_LISTA` ou `SO_PELA_LISTA` (`lib/portal.js`).
   Se não sobrar nenhuma, responde a regra geral (CST 000 / cClassTrib 000001).

## Estrutura

```
api/tributacao-ncm.js   -> endpoint (equivale ao Webhook + IF + Respond do n8n)
lib/excecoes.js         -> nó "Consulta Lista de Exceções" (lista EXCECOES + busca)
lib/portal.js           -> nós "Consulta Portal" + "Filtra Diferenciado" (listas de configuração + parser)
vercel.json             -> região São Paulo (gru1) e rewrite /webhook/tributacao-ncm
```

Para mudar regras, edite só as listas no topo de `lib/excecoes.js` e `lib/portal.js` e faça um novo deploy.

## Testar localmente

Precisa de Node 18+ e não tem dependências para instalar:

```bash
npm run dev     # sobe em http://localhost:3000 e reinicia sozinho ao salvar arquivos
```

```
http://localhost:3000/api/tributacao-ncm?ncm=22021000
http://localhost:3000/webhook/tributacao-ncm?ncm=49011000
```

Para usar outra porta: `PORT=4000 npm run dev` (no PowerShell: `$env:PORT=4000; npm run dev`).
O `server.js` só serve para testes locais; a Vercel não usa esse arquivo.
Se preferir o ambiente idêntico ao da Vercel, use `npm run vercel-dev` (precisa da CLI `vercel` e de login).

## Deploy

Pela CLI:

```bash
npm i -g vercel
vercel          # primeiro deploy (cria o projeto)
vercel --prod   # produção
```

Ou suba a pasta para um repositório no GitHub e importe em vercel.com/new (sem configuração extra:
Framework Preset "Other", sem build command).

## Uso

```
GET https://SEU-PROJETO.vercel.app/api/tributacao-ncm?ncm=22021000
GET https://SEU-PROJETO.vercel.app/api/tributacao-ncm?ncm=2202.10.00&dfeTypes=NFCE
GET https://SEU-PROJETO.vercel.app/webhook/tributacao-ncm?ncm=22021000   (mesmo caminho do n8n)
```

| Parâmetro  | Obrigatório | Padrão | Observação                               |
|------------|-------------|--------|------------------------------------------|
| `ncm`      | sim         | —      | 8 dígitos; pontos e traços são ignorados |
| `dfeTypes` | não         | `NFE`  | repassado ao portal                      |

### Respostas

Da lista de exceções:

```json
{ "ncm": "49011000", "diferenciado": true, "origem": "lista", "cst": "410", "cClassTrib": "410008",
  "descricao": "Livros, brochuras e impressos semelhantes", "reducaoCBS": 100, "reducaoIBS": 100 }
```

Do portal (sugestão diferenciada aceita):

```json
{ "ncm": "...", "diferenciado": true, "origem": "portal", "cst": "200", "cClassTrib": "200034",
  "descricao": "...", "reducaoCBS": 60, "reducaoIBS": 60 }
```

Regra geral:

```json
{ "ncm": "22021000", "diferenciado": false, "origem": "regra geral", "cst": "000", "cClassTrib": "000001",
  "descricao": "Situações tributadas integralmente pelo IBS e CBS.", "reducaoCBS": 0, "reducaoIBS": 0 }
```

NCM inválida (status 200, igual ao n8n):

```json
{ "erro": "Informe a NCM com 8 digitos, ex.: ?ncm=22021000" }
```

Portal fora do ar ou lento (status 502; no n8n o fluxo simplesmente falhava):

```json
{ "ncm": "22021000", "erro": "Não foi possível consultar o portal da SVRS", "detalhe": "Portal respondeu HTTP 503" }
```
