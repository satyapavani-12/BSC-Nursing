// Verifies the single-file bundle that gets pasted into the Cloudflare dashboard.
// Usage: node scripts/bundle-check.mjs   (expects wrangler dev on port 8788)
import { webcrypto as crypto } from 'node:crypto';

const base = 'http://127.0.0.1:8788';

async function waitForServer() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(base + '/health');
      if (response.ok) return response;
    } catch (error) {
      /* not up yet */
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error('server never came up');
}

const health = await waitForServer();
console.log('health:', health.status, await health.text());
console.log('cors:', health.headers.get('access-control-allow-origin'));

const { privateKey, publicKey } = await crypto.subtle.generateKey(
  { name: 'ECDH', namedCurve: 'P-256' },
  true,
  ['deriveBits'],
);
const p256dh = Buffer.from(new Uint8Array(await crypto.subtle.exportKey('raw', publicKey))).toString(
  'base64url',
);
const auth = Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString('base64url');
const endpoint = 'https://example.invalid/push/bundle-test-' + Date.now();

const subscribed = await fetch(base + '/subscribe', {
  method: 'POST',
  headers: { 'content-type': 'application/json', Origin: 'http://localhost:4321' },
  body: JSON.stringify({ subscription: { endpoint, keys: { p256dh, auth } } }),
});
console.log('subscribe:', subscribed.status, await subscribed.text());

const unsubscribed = await fetch(base + '/unsubscribe', {
  method: 'POST',
  headers: { 'content-type': 'application/json', Origin: 'http://localhost:4321' },
  body: JSON.stringify({ endpoint }),
});
console.log('unsubscribe:', unsubscribed.status, await unsubscribed.text());
