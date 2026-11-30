import http from 'node:http';
import handler from './api/tributacao-ncm.js';

const PORT = Number(process.env.PORT) || 3000;
const ROTAS = new Set(['/api/tributacao-ncm', '/webhook/tributacao-ncm']);

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    if (!ROTAS.has(url.pathname.replace(/\/$/, ''))) {
      res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ erro: 'Rota não encontrada. Use /api/tributacao-ncm?ncm=22021000' }));
    }

    req.query = {};
    for (const [k, v] of url.searchParams) {
      req.query[k] = k in req.query ? [].concat(req.query[k], v) : v;
    }
    res.status = (code) => ((res.statusCode = code), res);
    res.json = (body) => {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify(body));
      return res;
    };

    const inicio = Date.now();
    try {
      await handler(req, res);
    } catch (e) {
      console.error(e);
      if (!res.headersSent) res.status(500).json({ erro: 'Erro interno', detalhe: e?.message });
    }
    console.log(`${req.method} ${req.url} -> ${res.statusCode} (${Date.now() - inicio} ms)`);
  })
  .listen(PORT, () => {
    console.log(`API local em http://localhost:${PORT}/api/tributacao-ncm?ncm=22021000`);
  });
