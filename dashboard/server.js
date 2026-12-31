#!/usr/bin/env node
/**
 * FreeLane Mission Control Dashboard Server
 * Zero-dependency local HTTP server serving dashboard/index.html
 * and live JSON data from .project/board.json.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';
const ROOT_DIR = path.resolve(__dirname, '..');
const BOARD_PATH = path.join(ROOT_DIR, '.project', 'board.json');
const INDEX_PATH = path.join(__dirname, 'index.html');

function sendJson(res, statusCode, payload) {
  const body = typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
  });
  res.end(body);
}

function sendHtml(res, statusCode, html) {
  res.writeHead(statusCode, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(html);
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'GET' && (reqUrl.pathname === '/' || reqUrl.pathname === '/index.html')) {
    fs.readFile(INDEX_PATH, 'utf8', (err, html) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Failed to read dashboard/index.html');
        return;
      }
      sendHtml(res, 200, html);
    });
    return;
  }

  if (req.method === 'GET' && (reqUrl.pathname === '/api/board.json' || reqUrl.pathname === '/board.json')) {
    fs.readFile(BOARD_PATH, 'utf8', (err, data) => {
      if (err) {
        sendJson(res, 500, { error: 'Unable to read .project/board.json' });
        return;
      }
      sendJson(res, 200, data);
    });
    return;
  }

  if (req.method === 'GET' && reqUrl.pathname === '/health') {
    sendJson(res, 200, { ok: true, service: 'freelane-mission-control', timestamp: new Date().toISOString() });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, HOST, () => {
  console.log(`FreeLane Mission Control running at http://${HOST}:${PORT}`);
  console.log(`Reading live board state from ${BOARD_PATH}`);
});

function shutdown() {
  server.close(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
