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
    'JsEmcXvU7h2GU7sMXmRgobySS9aluuSPKeGLCi4T_Lc6bDy4uNS_v1sYQv234iUx9MhySeR_Z1FK7li7Twww_Q',
  /** When the daily reminder arrives. Keep in sync with the cron in wrangler.toml. */
  sendTimeLabel: '7:00 am IST',
} as const;
