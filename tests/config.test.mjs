// The contract with the site (webresume: src/lib/ios-app.ts) and the shape Capacitor needs.
// Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';

const load = async (host) => {
  if (host) process.env.WR_HOST = host; else delete process.env.WR_HOST;
  return (await import(`../capacitor.config.ts?h=${encodeURIComponent(host ?? '')}`)).default;
};

test('the site recognises the app by this User-Agent token', async () => {
  const c = await load();
  assert.match(c.appendUserAgent, /^WebResumeiOS\/\d+\.\d+\.\d+$/);
});

test('production by default, a bare origin (Capacitor treats a path as a prefix)', async () => {
  const c = await load();
  assert.equal(c.server.url, 'https://webresume.live');
  assert.deepEqual(c.server.allowNavigation, ['auth.webresume.live']);
  assert.equal(c.server.errorPath, 'offline.html');
  assert.equal(c.appId, 'live.webresume.app');
});

test('TEST build keeps sign-in inside the app', async () => {
  const c = await load('https://test.webresume.live/some/path');
  assert.equal(c.server.url, 'https://test.webresume.live');
  assert.deepEqual(c.server.allowNavigation, ['auth.webresume.live']);
});

test('plain http is refused except on the LAN', async () => {
  await assert.rejects(load('http://example.com'));
  const dev = await load('http://192.168.1.50:3000');
  assert.equal(dev.server.cleartext, true);
});

test('a purchase is left open until the site has verified it', async () => {
  const c = await load();
  assert.equal(c.plugins.NativePurchases.autoFinishTransactions, false);
});
