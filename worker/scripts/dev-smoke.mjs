import { webcrypto as crypto } from 'node:crypto';
import { buildPushHTTPRequest } from '@pushforge/builder';
import { readFileSync } from 'node:fs';

const base = 'http://127.0.0.1:8787';
const b64u = (bytes) =>
  Buffer.from(bytes).toString('base64url');

const { privateKey, publicKey } = await crypto.subtle.generateKey(
  { name: 'ECDH', namedCurve: 'P-256' },
  true,
  ['deriveBits'],
);
const pubRaw = new Uint8Array(await crypto.subtle.exportKey('raw', publicKey));
const p256dh = b64u(pubRaw);
const auth = b64u(crypto.getRandomValues(new Uint8Array(16)));
const endpoint = 'https://example.invalid/push/' + 'a'.repeat(20);

const subscription = { endpoint, keys: { p256dh, auth } };

// 1. Subscribe
const subscribeRes = await fetch(base + '/subscribe', {
  method: 'POST',
  headers: { 'content-type': 'application/json', Origin: 'http://localhost:4321' },
  body: JSON.stringify({ subscription }),
});
console.log('subscribe:', subscribeRes.status, await subscribeRes.text());

// 2. Build a real push request locally to prove the crypto path works
const env = readFileSync('.dev.vars', 'utf8');
const privateJWK = JSON.parse(env.match(/VAPID_PRIVATE_KEY=(.*)/)[1]);
const request = await buildPushHTTPRequest({
  privateJWK,
  subscription,
  message: {
    payload: { title: 'Test', body: 'Body', url: 'https://thenursingprep.com/daily-quiz/' },
    adminContact: 'mailto:hello@thenursingprep.com',
    options: { ttl: 3600, topic: 'daily-quiz' },
  },
});
console.log('push request:', {
  endpoint: request.endpoint,
  headers: [...request.headers.entries()].map(([k, v]) => [k, k === 'authorization' ? v.slice(0, 30) + '…' : v]),
  bodyBytes: request.body.byteLength,
});

// 3. Trigger the cron handler
const cron = await fetch(base + '/__scheduled?cron=' + encodeURIComponent('30 1 * * *'));
console.log('scheduled:', cron.status, (await cron.text()).slice(0, 120));

// 4. Unsubscribe
await new Promise((r) => setTimeout(r, 1500));
const unsubRes = await fetch(base + '/unsubscribe', {
  method: 'POST',
  headers: { 'content-type': 'application/json', Origin: 'http://localhost:4321' },
  body: JSON.stringify({ endpoint }),
});
console.log('unsubscribe:', unsubRes.status, await unsubRes.text());
