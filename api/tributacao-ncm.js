import { consultarLista } from '../lib/excecoes.js';
import { consultarPortal, filtrarDiferenciado } from '../lib/portal.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return res.status(405).json({ erro: 'Use o método GET' });

  const q = req.query || {};
  const ncm = String(q.ncm || '').replace(/\D/g, '');

  if (!/^\d{8}$/.test(ncm)) {
    // mesmo corpo e mesmo status 200 do n8n, para não quebrar quem já consome a API
    return res.status(200).json({ erro: 'Informe a NCM com 8 digitos, ex.: ?ncm=22021000' });
  }

  const daLista = consultarLista(ncm);
  if (daLista) return res.status(200).json(daLista);

  try {
    const html = await consultarPortal(ncm, q.dfeTypes || 'NFE');
    return res.status(200).json(filtrarDiferenciado(html, ncm));
  } catch (e) {
    const motivo = e?.name === 'TimeoutError' ? 'o portal demorou demais para responder' : e?.message;
    return res.status(502).json({ ncm, erro: 'Não foi possível consultar o portal da SVRS', detalhe: motivo });
  }
}
