#!/usr/bin/env node
// Local-only proxy for MusicBrainz. Requests carry an identifiable User-Agent
// and are spaced to remain within MusicBrainz's one-request-per-second limit.
const http = require('node:http');
const PORT = Number(process.env.MB_PORT || 3031);
const UA = 'MusicDiscoveryProject/1.6.0 (local metadata importer; contact: project owner)';
let lastRequest = 0;

async function requestMusicBrainz(path, res) {
  const wait = Math.max(0, 1100 - (Date.now() - lastRequest));
  await new Promise(resolve => setTimeout(resolve, wait));
  lastRequest = Date.now();
  try {
    const remote = await fetch('https://musicbrainz.org/ws/2/' + path, {
      headers: { 'User-Agent': UA, 'Accept': 'application/json' }
    });
    const body = await remote.text();
    res.writeHead(remote.status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(body);
  } catch (error) {
    res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'MusicBrainz request failed', detail: error.message }));
  }
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const u = new URL(req.url, `http://127.0.0.1:${PORT}`);
  if (u.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true, service: 'MusicBrainz local proxy', version: '1.6.0' }));
  }
  if (req.method !== 'GET') { res.writeHead(405); return res.end('Method not allowed'); }

  if (u.pathname === '/api/musicbrainz/releases') {
    const query = u.searchParams.get('query');
    if (!query || query.length > 500) {
      res.writeHead(400); return res.end('A query of 1–500 characters is required.');
    }
    const params = new URLSearchParams({ query, fmt: 'json', limit: '10' });
    return requestMusicBrainz('release/?' + params, res);
  }

  const groupMatch = u.pathname.match(/^\/api\/musicbrainz\/release-groups\/([0-9a-f-]{36})$/i);
  if (groupMatch) {
    const id = groupMatch[1];
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
      res.writeHead(400); return res.end('A valid MusicBrainz release-group ID is required.');
    }
    const inc = 'releases';
    return requestMusicBrainz('release-group/' + id + '?' + new URLSearchParams({ inc, fmt: 'json' }), res);
  }

  const releaseMatch = u.pathname.match(/^\/api\/musicbrainz\/releases\/([0-9a-f-]{36})$/i);
  if (releaseMatch) {
    const id = releaseMatch[1];
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
      res.writeHead(400); return res.end('A valid MusicBrainz release ID is required.');
    }
    const inc = 'artist-credits+labels+recordings+release-groups+media';
    return requestMusicBrainz('release/' + id + '?' + new URLSearchParams({ inc, fmt: 'json' }), res);
  }

  res.writeHead(404); res.end('Not found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`MusicBrainz helper listening at http://127.0.0.1:${PORT}\nKeep this terminal open while using the Import tab. Press Ctrl+C to stop.`);
});
