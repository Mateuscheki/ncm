// ===== CONFIGURACAO =====
// cClassTribs que devem ser tratados como REGRA GERAL (edite esta lista quando precisar)
export const TRATAR_COMO_REGRA_GERAL = ['200008', '200031'];
// Aba "Fora da lista" da planilha: dependem de quem compra, de onde ele está ou da operação,
// não do produto. Se o portal sugerir um destes, ele é ignorado.
export const FORA_DA_LISTA = [
  '200001',                               // Zona de Processamento de Exportação
  '200002',                               // venda a produtor rural não contribuinte / TAC
  '200005', '200008', '200010', '200011', // alíquota zero só para órgão público/entidade de saúde
  '200006', '200012',                     // emergência de saúde pública
  '200015',                               // automóveis para taxistas e PcD
  '200020', '200054',                     // cooperativas
  '200022', '200023', '200024',           // ZFM e Áreas de Livre Comércio
  '515001',                               // diferimento de insumos agropecuários
  '400001', '400002', '400003', '400004', // isenções (transporte coletivo, bagagens, remessas)
  '410001', '410002', '410003', '410026', '410999', // bonificação, transferência, doação, amostra
  '410011',                               // ouro ativo financeiro
  ...Array.from({ length: 29 }, (_, i) => String(550001 + i)), // suspensões 550001 a 550029
];
// Imunidade e alíquota zero por produto valem só pela lista (mesmos cClassTribs da tabela em
// lib/excecoes.js). Se o portal sugerir um deles fora da lista, ele é ignorado.
export const SO_PELA_LISTA = ['410008', '410009', '200003', '200004', '200007', '200009', '200013', '200014', '200053'];
// O que retornar quando a NCM cai na regra geral
export const REGRA_GERAL = {
  cst: '000',
  cClassTrib: '000001',
  descricao: 'Situações tributadas integralmente pelo IBS e CBS.',
  reducaoCBS: 0,
  reducaoIBS: 0,
};
// ========================

const PORTAL_URL = 'https://dfe-portal.svrs.rs.gov.br/CFF/ClassificacaoTributariaNcm';

/**
 * Busca o HTML da classificação tributária da NCM no portal da SVRS.
 * dfeTypes pode ser uma string ('NFE') ou uma lista (?dfeTypes=NFE&dfeTypes=NFCE).
 */
export async function consultarPortal(ncm, dfeTypes = 'NFE', { timeoutMs = 15000 } = {}) {
  const url = new URL(PORTAL_URL);
  url.searchParams.append('ncm', ncm);
  for (const tipo of [].concat(dfeTypes)) url.searchParams.append('dfeTypes', tipo);

  const resp = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; tributacao-ncm/1.0)',
      Accept: 'text/html,application/xhtml+xml',
    },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!resp.ok) throw new Error(`Portal respondeu HTTP ${resp.status}`);
  return resp.text();
}

/**
 * Lê o HTML do portal e devolve a primeira sugestão que não está nas listas de ignorados,
 * ou a regra geral quando não sobra nenhuma.
 */
export function filtrarDiferenciado(htmlBruto, ncm) {
  const html = String(htmlBruto || '');
  const ignorar = new Set([...TRATAR_COMO_REGRA_GERAL, ...FORA_DA_LISTA, ...SO_PELA_LISTA]);

  // HTML -> linhas de texto
  const texto = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, '\n')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  const linhas = texto.split('\n').map(l => l.trim()).filter(Boolean);

  const pos = [];
  linhas.forEach((l, i) => { if (/^\d{6}$/.test(l)) pos.push(i); });

  const itens = [];
  let cst = null, p = 0;
  for (let i = 0; i < linhas.length; i++) {
    const mCst = linhas[i].match(/^CST\s+(\d{3})\s+(.*)$/);
    if (mCst) { cst = { codigo: mCst[1], descricao: mCst[2] }; continue; }
    if (i !== pos[p]) continue;
    const prox = pos[p + 1]; p++;
    let fim = prox ? prox - 2 : linhas.length;
    for (let j = i + 1; j < fim; j++) {
      if (/^CST\s+\d{3}\s/.test(linhas[j]) || /^Nenhuma sugest/i.test(linhas[j])) { fim = j; break; }
    }
    const corpo = linhas.slice(i + 1, fim).join(' ').replace(/\s+/g, ' ');
    const marcador = linhas.slice(Math.max(0, i - 2), i).join(' / ');
    if (/regra geral/i.test(marcador)) continue; // vale para qualquer NCM: descarta

    const anexo = corpo.match(/Anexo\s+(\S+)\s+Item\s+(\S+)/i);
    const cond = corpo.match(/Condi..o:\s*(.+?)(?=\s+CBS:|$)/i);
    const cbs = corpo.match(/CBS:\s*(\d+)\s*%/);
    const ibs = corpo.match(/IBS:\s*(\d+)\s*%/);
    const tipo = cst ? cst.descricao : '';
    let descricao = corpo.replace(/Anexo\s+\S+\s+Item\s+\S+/i, '').split(/Condi..o:|CBS:/i)[0].trim();
    let condicao = cond ? cond[1].trim() : null;
    if (tipo) {
      if (descricao.endsWith(tipo)) descricao = descricao.slice(0, -tipo.length).trim();
      if (condicao && condicao.endsWith(tipo)) condicao = condicao.slice(0, -tipo.length).trim();
    }
    itens.push({
      cst: cst ? cst.codigo : linhas[i].slice(0, 3),
      cClassTrib: linhas[i],
      anexo: anexo ? anexo[1] : null,
      item: anexo ? anexo[2] : null,
      descricao,
      condicao,
      reducaoCBS: cbs ? Number(cbs[1]) : null,
      reducaoIBS: ibs ? Number(ibs[1]) : null,
    });
  }

  const primeiro = itens.find(t => !ignorar.has(t.cClassTrib));

  if (!primeiro) {
    return { ncm, diferenciado: false, origem: 'regra geral', ...REGRA_GERAL };
  }
  return {
    ncm,
    diferenciado: true,
    origem: 'portal',
    cst: primeiro.cst,
    cClassTrib: primeiro.cClassTrib,
    descricao: primeiro.descricao,
    reducaoCBS: primeiro.reducaoCBS,
    reducaoIBS: primeiro.reducaoIBS,
  };
}
