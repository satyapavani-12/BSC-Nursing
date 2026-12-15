/**
 * Web Push settings for the daily quiz reminder.
 *
 * The public key is safe to publish: it only identifies this site to the
 * browser's push service. The matching private key lives in Cloudflare as the
 * `VAPID_PRIVATE_KEY` secret of the `tnp-push` Worker (see `worker/README.md`).
 *
 * If the Worker is deployed somewhere other than `push.thenursingprep.com`,
 * change `endpoint` here and in `worker/wrangler.toml`.
 */
export const PUSH = {
  /** Base URL of the notifier Worker, no trailing slash. */
  endpoint: 'https://push.thenursingprep.com',
  /** VAPID public key, base64url uncompressed P-256 point. */
  publicKey:
    '8Sd8Sd27M9B-iLeLGV4KhZjWFDeDcG7sSaEf5sWP6n3SWOzIx1dAyHQZZhn0b1hbHCj7UVCfUqtzpKluvuPbrw',
  /** When the daily reminder arrives. Keep in sync with the cron in wrangler.toml. */
  sendTimeLabel: '7:00 am IST',
} as const;
