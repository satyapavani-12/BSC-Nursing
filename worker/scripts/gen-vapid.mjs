/**
 * Generates a VAPID key pair for Web Push.
 *
 *   node scripts/gen-vapid.mjs
 *
 * The public key goes into the website (`src/data/push.ts`, field `publicKey`).
 * The private key is a secret: store it with
 *
 *   npx wrangler secret put VAPID_PRIVATE_KEY
 *
 * or put it in `worker/.dev.vars` for local runs. Never commit it.
 *
 * Regenerating the pair invalidates every existing subscription, so only do
 * that if the private key leaks.
 */
import { generateKeyPairSync } from 'node:crypto';

const { publicKey, privateKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });

const pub = publicKey.export({ format: 'jwk' });
const priv = privateKey.export({ format: 'jwk' });

// Uncompressed P-256 point without the 0x04 prefix: 32 bytes of x + 32 bytes of y.
const raw = Buffer.concat([Buffer.from(pub.x, 'base64url'), Buffer.from(pub.y, 'base64url')]);

const jwk = {
  kty: 'EC',
  crv: 'P-256',
  x: pub.x,
  y: pub.y,
  d: priv.d,
};

console.log('');
console.log('VAPID public key  (src/data/push.ts -> publicKey):');
console.log(raw.toString('base64url'));
console.log('');
console.log('VAPID private key (wrangler secret -> VAPID_PRIVATE_KEY):');
console.log(JSON.stringify(jwk));
console.log('');
