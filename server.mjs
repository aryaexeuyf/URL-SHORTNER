import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8787);
const API_KEY = process.env.SID_API_KEY;
const API_BASE = 'https://api.s.id/v2';
const MAX_BODY = 16 * 1024;

if (!API_KEY) {
  console.error('Konfigurasi SID_API_KEY durung ana. Gawe file .env saka .env.example banjur isi key anyar s.id.');
  process.exit(1);
}

function send(res, status, payload, headers = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  });
  res.end(JSON.stringify(payload));
}

async function readJson(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > MAX_BODY) throw Object.assign(new Error('Request terlalu gedhe.'), { status: 413 });
  }
  try { return JSON.parse(body || '{}'); }
  catch { throw Object.assign(new Error('Format JSON ora valid.'), { status: 400 }); }
}

function safeApiMessage(payload, status) {
  const msg = payload?.message || payload?.error || payload?.errors?.[0]?.message;
  if (status === 401) return 'API key s.id ora valid. Priksa maneh secret SID_API_KEY.';
  if (status === 403) return 'API key ora duwe scope/izin kanggo nggawe link.';
  if (status === 422) return typeof msg === 'string' ? msg : 'URL utawa custom alias ora lolos validasi s.id.';
  if (status === 429) return 'Limit request utawa kuota harian s.id wis tekan.';
  return typeof msg === 'string' ? msg : `Layanan s.id mbales HTTP ${status}.`;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
      const html = await readFile(path.join(ROOT, 'index.html'));
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Content-Security-Policy': "default-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      });
      return res.end(html);
    }

    if (url.pathname !== '/api/shorten' || req.method !== 'POST') {
      return send(res, 404, { error: 'Endpoint ora ditemokake.' });
    }

    const input = await readJson(req);
    const longUrl = typeof input.long_url === 'string' ? input.long_url.trim() : '';
    const customSlug = typeof input.custom_slug === 'string' ? input.custom_slug.trim() : '';
    if (!longUrl) return send(res, 400, { error: 'long_url wajib diisi.' });
    let parsed;
    try { parsed = new URL(longUrl); } catch { return send(res, 400, { error: 'URL tujuan ora valid.' }); }
    if (!['http:', 'https:'].includes(parsed.protocol)) return send(res, 400, { error: 'Protokol URL kudu http utawa https.' });
    if (customSlug && !/^[A-Za-z0-9_-]{3,40}$/.test(customSlug)) {
      return send(res, 400, { error: 'Custom alias kudu 3–40 karakter (huruf, angka, - utawa _).' });
    }

    const apiResponse = await fetch(`${API_BASE}/links`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ long_url: parsed.href, ...(customSlug ? { custom_slug: customSlug } : {}) }),
      signal: AbortSignal.timeout(20000),
    });
    const responseText = await apiResponse.text();
    let payload = {};
    try { payload = responseText ? JSON.parse(responseText) : {}; } catch { /* response non-JSON */ }
    if (!apiResponse.ok) {
      return send(res, apiResponse.status, { error: safeApiMessage(payload, apiResponse.status) });
    }
    const shortUrl = payload?.data?.short_url || payload?.short_url || payload?.data?.data?.short_url;
    if (!shortUrl) return send(res, 502, { error: 'API s.id sukses mbales, nanging short_url ora ditemokake ing response.' });
    return send(res, 200, { short_url: shortUrl });
  } catch (error) {
    const status = Number.isInteger(error.status) ? error.status : (error.name === 'TimeoutError' ? 504 : 500);
    const message = status === 504 ? 'Koneksi menyang s.id timeout. Coba maneh.' : (error.message || 'Kesalahan server.');
    return send(res, status, { error: message });
  }
});

server.listen(PORT, () => {
  console.log(`Al-in One URL Shortener aktif: http://localhost:${PORT}`);
});
