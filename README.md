# API Tributação por NCM

Rota online: ```https://ncm-mu.vercel.app/api/tributacao-ncm?ncm=2202.10.00```

API HTTP que devolve a classificação tributária (IBS/CBS) de uma NCM. É a versão em código do fluxo n8n
`tributacao-ncm`, com as mesmas regras:

1. Valida a NCM (8 dígitos).
2. Procura na **lista de exceções** (`lib/excecoes.js`): imunes (410) e alíquota zero (200) da planilha
   "NCMs imunes e com alíquota zero - compra para revenda Lucro Real". Se achar, responde direto, sem ir ao portal.
3. Senão, consulta o portal da SVRS (`ClassificacaoTributariaNcm`) e fica com a primeira sugestão que não
   esteja em `TRATAR_COMO_REGRA_GERAL`, `FORA_DA_LISTA` ou `SO_PELA_LISTA` (`lib/portal.js`).
   Se não sobrar nenhuma, responde a regra geral (CST 000 / cClassTrib 000001).

Roda em qualquer ambiente com Node 18+ e não tem dependências para instalar: servidor próprio, VM, container,
Render, Railway, Fly.io, Vercel etc.

## Estrutura

```
api/tributacao-ncm.js   -> handler da rota (equivale ao Webhook + IF + Respond do n8n)
lib/excecoes.js         -> nó "Consulta Lista de Exceções" (lista EXCECOES + busca)
lib/portal.js           -> nós "Consulta Portal" + "Filtra Diferenciado" (listas de configuração + parser)
server.js               -> servidor HTTP em Node puro (usado no desenvolvimento e em hospedagens Node comuns)
vercel.json             -> config só para a Vercel: região São Paulo (gru1) e rewrite /webhook/tributacao-ncm
```

Para mudar regras, edite só as listas no topo de `lib/excecoes.js` e `lib/portal.js` e publique de novo.

## Rodar

```bash
npm run dev     # desenvolvimento: reinicia sozinho ao salvar arquivos
npm start       # produção
```

Sobe em `http://localhost:3000`. Para usar outra porta, defina a variável `PORT`
(`PORT=4000 npm start`; no PowerShell: `$env:PORT=4000; npm start`).

```
http://localhost:3000/api/tributacao-ncm?ncm=22021000
http://localhost:3000/webhook/tributacao-ncm?ncm=49011000
```

## Deploy

### Qualquer hospedagem Node (VM, Render, Railway, Fly.io, Docker...)

Não há etapa de build. Basta copiar o projeto e executar `npm start` (ou `node server.js`), passando a porta
em `PORT` se a plataforma exigir. Exemplo de `Dockerfile`:

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
ENV PORT=3000
EXPOSE 3000
CMD ["node", "server.js"]
```

Prefira uma região no Brasil (ou próxima), para reduzir a latência das consultas ao portal da SVRS.

### Vercel

O handler em `api/tributacao-ncm.js` já está no formato de função serverless da Vercel, e o `vercel.json`
cuida da região e da rota `/webhook/...` (nesse caso o `server.js` não é usado). O `"framework": null` no
`vercel.json` força o preset "Other"; sem ele a Vercel trata o projeto como servidor Node, procura o
`server.js` (que o `.vercelignore` exclui) e o build falha com "No entrypoint found".

```bash
npm i -g vercel
vercel          # primeiro deploy (cria o projeto)
vercel --prod   # produção (ou: npm run deploy)
```

Também dá para importar o repositório em vercel.com/new (Framework Preset "Other", sem build command).
Para simular o ambiente da Vercel localmente: `npm run vercel-dev` (precisa da CLI e de login).

## Uso

```
GET https://SEU-HOST/api/tributacao-ncm?ncm=22021000
GET https://SEU-HOST/api/tributacao-ncm?ncm=2202.10.00&dfeTypes=NFCE
GET https://SEU-HOST/webhook/tributacao-ncm?ncm=22021000   (mesmo caminho do n8n)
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
