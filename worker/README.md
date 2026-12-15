# tnp-push — daily quiz reminder Worker

A single Cloudflare Worker that stores push subscriptions and sends the
"today's nursing question is ready" notification at **07:00 IST** every day.

- `POST /subscribe` — stores `{ endpoint, keys }`, sends a welcome push.
- `POST /unsubscribe` — deletes the record for that endpoint.
- `GET /health` — returns the cron expression, for a quick liveness check.
- Cron `30 1 * * *` (UTC) — fetches `/daily-quiz.json` from the site, picks the
  question for the current IST day, and pushes it to every stored subscription.

Nothing else about the site changes: the browser talks to this Worker directly,
and the Worker reads the question feed over HTTPS.

## One-time setup

Run these from this `worker/` folder. You need a Cloudflare account with
`thenursingprep.com` added as a zone.

```bash
npm install

# 1. Create the KV namespace and copy the printed id into wrangler.toml
npx wrangler kv namespace create SUBS

# 2. Store the VAPID private key (the JSON printed by scripts/gen-vapid.mjs)
npx wrangler secret put VAPID_PRIVATE_KEY

# 3. Deploy. This also creates the push.thenursingprep.com DNS record and
#    attaches the cron trigger.
npx wrangler deploy
```

Check it is live:

```bash
curl https://push.thenursingprep.com/health
# {"ok":true,"cron":"30 1 * * *"}
```

The reminder card on `/daily-quiz/` calls this endpoint before it appears, so if
the Worker is not deployed (or is down) readers never see a button that cannot
work. Deploying the Worker is therefore what switches the feature on — no site
rebuild needed.

If you deploy to a different hostname, update `endpoint` in
`../src/data/push.ts` and the `pattern` in `wrangler.toml` so they match.

## Local development

`.dev.vars` (gitignored) is already created with a local VAPID key. To exercise
the whole path without a real browser subscription:

```bash
# terminal 1 — the site
cd .. && npm run dev

# terminal 2 — the Worker, with cron triggers callable over HTTP
npm run dev

# terminal 3 — smoke test: subscribe, build a real encrypted push request,
# fire the cron, unsubscribe
node scripts/dev-smoke.mjs
```

`npm run dev` starts `wrangler dev --test-scheduled`, so
`GET http://127.0.0.1:8787/__scheduled?cron=30+1+*+*+*` runs the daily send
immediately instead of waiting for 01:30 UTC.

While testing locally, point `endpoint` in `src/data/push.ts` at
`http://127.0.0.1:8787`, and set `SITE_URL=http://localhost:4321` in
`.dev.vars`. Both are already set up this way; revert `src/data/push.ts` before
committing.

## Operating it

```bash
npx wrangler tail                 # live logs, one JSON line per daily send
npx wrangler deployments list     # rollback targets
```

The daily send logs `{"event":"daily_push","sent":N,"removed":M,"failed":K,"deckSize":40}`.
`sent` is the number of notifications accepted by the push services, `removed`
is expired subscriptions that were cleaned up, `failed` is everything else.

Expired subscriptions (HTTP 404/410 from the push service) are deleted
automatically, so the KV store stays roughly equal to the number of people who
still have reminders on.

### Subscriber count

Cloudflare dashboard → Workers & Pages → KV → `SUBS`. The key count is the
number of active browsers.

## Caveats worth knowing

- **Cron is best effort.** Cloudflare may fire a few minutes late at peak times;
  a 07:00 IST reminder typically lands 07:00–07:08.
- **iPhone and iPad** only receive web push if the site was added to the Home
  Screen (iOS 16.4+). The reminder component hides the button and explains this
  on iOS Safari instead of failing silently.
- **The deck is 40 questions**, so the rotation repeats every 40 days. Grow
  `DAILY_DECK` before the notifications feel stale.
- **Regenerating the VAPID keys invalidates every subscription.** Only do it if
  the private key leaks, and expect everyone to re-enable reminders.
- **Privacy:** a subscription is an endpoint URL plus two public keys; it is not
  linked to an identity. It is described in the site's privacy policy and is
  deleted when the reader turns reminders off.
