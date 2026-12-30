// Checks the inbox sign-in. Run with: npm test. No database is needed: a request that passes
// the sign-in then answers 503 (no database), and one that doesn't answers 401 or 429.
const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { spawn } = require('node:child_process');

const TOKEN = 'made-up-token-for-tests-0123456789abcdef';
const ROUTES = [
  ['GET', '/api/enquiries'],
  ['GET', '/api/applications'],
  ['GET', '/api/applications/1/resume'],
  ['POST', '/api/enquiries/1/status'],
  ['POST', '/api/applications/1/status'],
];

let port = 3900 + (process.pid % 1000);
async function start(t, adminToken) {
  const base = `http://127.0.0.1:${++port}`;
  const child = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
    env: { PATH: process.env.PATH, PORT: String(port), ADMIN_TOKEN: adminToken },
    stdio: 'ignore',
  });
  t.after(() => child.kill());
  for (let i = 0; ; i++) {
    try { await fetch(`${base}/health`); break; } catch (err) {
      if (i > 100) throw err;
      await new Promise((r) => setTimeout(r, 50));
    }
  }
  // "from" is the visitor's address as the proxy in front would report it.
  return async (method, route, { token, from = '203.0.113.1' } = {}) => {
    const headers = { 'X-Forwarded-For': from, 'Content-Type': 'application/json' };
    if (token !== undefined) headers.Authorization = `Bearer ${token}`;
    const body = method === 'POST' ? JSON.stringify({ status: 'replied' }) : undefined;
    return (await fetch(base + route, { method, headers, body })).status;
  };
}

test('every private route needs the right token', async (t) => {
  const call = await start(t, TOKEN);
  for (const [method, route] of ROUTES) {
    assert.equal(await call(method, route), 401, `${route} without a token`);
    assert.equal(await call(method, route, { token: 'wrong' }), 401, `${route} with a wrong token`);
    assert.equal(await call(method, route, { token: TOKEN }), 503, `${route} with the right token`);
  }
});

test('20 wrong tokens make that address wait, and only that address', async (t) => {
  const call = await start(t, TOKEN);
  for (let i = 0; i < 20; i++) assert.equal(await call('GET', '/api/enquiries', { token: 'wrong' }), 401);
  assert.equal(await call('GET', '/api/enquiries', { token: 'wrong' }), 429);
  assert.equal(await call('GET', '/api/enquiries', { token: TOKEN }), 429);
  assert.equal(await call('GET', '/api/enquiries', { token: TOKEN, from: '203.0.113.2' }), 503);
});

test('requests without a token do not count as tries', async (t) => {
  const call = await start(t, TOKEN);
  for (let i = 0; i < 25; i++) assert.equal(await call('GET', '/api/enquiries'), 401);
  assert.equal(await call('GET', '/api/enquiries', { token: TOKEN }), 503);
});

for (const [name, value] of [['missing', ''], ['shorter than 32 characters', 'short-token']]) {
  test(`the inbox stays closed when ADMIN_TOKEN is ${name}`, async (t) => {
    const call = await start(t, value);
    for (const [method, route] of ROUTES) assert.equal(await call(method, route, { token: value }), 401, route);
  });
}
