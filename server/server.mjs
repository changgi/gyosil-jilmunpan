#!/usr/bin/env node
// 교실 질문판 — 로컬 서버 (의존성 0)
// 정적 웹 화면 + API: /api/health · /api/analyze (POST) · /api/benchmark
// 상태를 저장하지 않는다. HOST 기본값은 127.0.0.1.

import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { QUESTIONS } from '../data/questions.js';
import { VERSION, THRESHOLD } from '../engine/classify.js';
import { analyze, splitQuestions } from '../engine/analyze.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 8787);

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8',
};

function send(res, code, body, type = 'application/json; charset=utf-8') {
  const data = typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' });
  res.end(data);
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > 200_000) throw Object.assign(new Error('body too large'), { code: 413 });
    chunks.push(c);
  }
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

async function handleApi(req, res, url) {
  const path = url.pathname;
  if (req.method === 'GET' && path === '/api/health') {
    return send(res, 200, { ok: true, service: 'gyosil-jilmunpan', version: VERSION, questions: QUESTIONS.length, threshold: THRESHOLD });
  }
  if (req.method === 'GET' && path === '/api/benchmark') {
    try {
      const raw = await readFile(join(ROOT, 'reports', 'benchmark.json'), 'utf8');
      return send(res, 200, raw, 'application/json; charset=utf-8');
    } catch { return send(res, 404, { error: 'reports/benchmark.json 없음 — npm run bench 먼저' }); }
  }
  if (req.method === 'POST' && path === '/api/analyze') {
    const body = await readBody(req);
    let lines;
    if (Array.isArray(body.questions)) lines = body.questions.map((x) => String(x));
    else lines = splitQuestions(body.text || '');
    if (!lines.length) return send(res, 400, { error: 'text 또는 questions[] 가 필요합니다' });
    const a = analyze(lines);
    return send(res, 200, {
      total: a.total, clusterCount: a.clusterCount, duplicateQuestions: a.duplicateQuestions,
      top10Size: a.top10Size, top10Share: a.top10Share, byCategory: a.byCategory, latencyMs: a.latencyMs,
      top10: a.top10.map((c) => ({ rank: c.rank, size: c.size, category: c.category, rep: c.rep })),
    });
  }
  return send(res, 404, { error: '알 수 없는 API', path });
}

async function serveStatic(req, res, url) {
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/') rel = '/index.html';
  const file = normalize(join(ROOT, rel));
  if (!file.startsWith(ROOT + sep)) return send(res, 403, 'forbidden', 'text/plain; charset=utf-8');
  try {
    const data = await readFile(file);
    return send(res, 200, data, MIME[extname(file).toLowerCase()] || 'application/octet-stream');
  } catch {
    return send(res, 404, 'not found', 'text/plain; charset=utf-8');
  }
}

export function createServer() {
  return http.createServer(async (req, res) => {  // nextsast:ignore ULTRA-TLS-002 — 127.0.0.1 로컬 전용 HTTP 서버(기본 HOST=127.0.0.1)
    try {
      const url = new URL(req.url, `http://${req.headers.host || '127.0.0.1'}`);
      if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url);
      if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'method not allowed', 'text/plain; charset=utf-8');
      return await serveStatic(req, res, url);
    } catch (err) {
      return send(res, err.code || 500, { error: String(err.message || err) });
    }
  });
}

if (process.argv[1] && process.argv[1].endsWith('server.mjs')) {
  const server = createServer();
  server.listen(PORT, HOST, () => {
    console.log(`gyosil-jilmunpan listening on http://${HOST}:${PORT} (questions ${QUESTIONS.length})`);
  });
}
