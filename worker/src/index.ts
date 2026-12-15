import { buildPushHTTPRequest } from '@pushforge/builder';
import { questionForDay, type DailyQuizFeed } from './quiz';

/**
 * Notifier for the daily quiz.
 *
 *   POST /subscribe    { subscription }  -> stores it, sends a welcome push
 *   POST /unsubscribe  { endpoint }      -> removes it
 *   GET  /health                          -> liveness check
 *
 * A cron trigger fires at 01:30 UTC (07:00 IST) every day and pushes the
 * question for that date to every stored subscription.
 */

export interface Env {
  SUBS: KVNamespace;
  VAPID_PRIVATE_KEY: string;
  VAPID_SUBJECT: string;
  SITE_URL: string;
  ALLOWED_ORIGINS: string;
}

interface StoredSubscription {
  endpoint: string;
  keys: { p256dh: string; auth: string };
  addedAt: string;
}

type PushPayload = {
  title: string;
  body: string;
  url: string;
  tag: string;
  icon?: string;
  badge?: string;
};

const FEED_PATH = '/daily-quiz.json';
const CRON = '30 1 * * *';

function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...headers },
  });
}

function corsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = request.headers.get('Origin') || '';
  const allowed = env.ALLOWED_ORIGINS.split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  const allow = allowed.includes(origin) ? origin : allowed[0] || 'https://thenursingprep.com';
  return {
    'access-control-allow-origin': allow,
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type',
    'access-control-max-age': '86400',
    vary: 'Origin',
  };
}

function parseSubscription(value: unknown): StoredSubscription | null {
  if (!value || typeof value !== 'object') return null;
  const candidate = value as Record<string, unknown>;
  const endpoint = candidate.endpoint;
  const keys = candidate.keys as Record<string, unknown> | undefined;

  if (typeof endpoint !== 'string' || endpoint.length > 1024 || !endpoint.startsWith('https://')) {
    return null;
  }
  if (!keys || typeof keys.p256dh !== 'string' || typeof keys.auth !== 'string') return null;
  if (!/^[A-Za-z0-9_-]{40,120}$/.test(keys.p256dh)) return null;
  if (!/^[A-Za-z0-9_-]{10,40}$/.test(keys.auth)) return null;

  return {
    endpoint,
    keys: { p256dh: keys.p256dh, auth: keys.auth },
    addedAt: new Date().toISOString(),
  };
}

async function subscriptionKey(endpoint: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(endpoint));
  const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0'));
  return 'sub:' + hex.join('');
}

async function loadFeed(env: Env): Promise<DailyQuizFeed | null> {
  const response = await fetch(env.SITE_URL + FEED_PATH, {
    headers: { accept: 'application/json' },
    cf: { cacheTtl: 300 },
  });
  if (!response.ok) return null;

  const feed = (await response.json()) as DailyQuizFeed;
  if (!feed || !Array.isArray(feed.deck) || feed.deck.length === 0) return null;
  return feed;
}

async function pushTo(
  env: Env,
  subscription: StoredSubscription,
  payload: PushPayload,
  options: { topic?: string; ttl?: number } = {},
): Promise<Response> {
  const request = await buildPushHTTPRequest({
    privateJWK: JSON.parse(env.VAPID_PRIVATE_KEY),
    subscription,
    message: {
      payload,
      adminContact: env.VAPID_SUBJECT,
      options: {
        ttl: options.ttl ?? 3600,
        urgency: 'normal',
        ...(options.topic ? { topic: options.topic } : {}),
      },
    },
  });

  return fetch(request.endpoint, {
    method: 'POST',
    headers: request.headers,
    body: request.body,
  });
}

async function subscribe(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch (error) {
    return json({ error: 'invalid_json' }, 400);
  }

  const subscription = parseSubscription((body as Record<string, unknown>)?.subscription);
  if (!subscription) return json({ error: 'invalid_subscription' }, 400);

  await env.SUBS.put(await subscriptionKey(subscription.endpoint), JSON.stringify(subscription));

  ctx.waitUntil(
    pushTo(
      env,
      subscription,
      {
        title: 'Reminders are on',
        body: 'The nursing question of the day will reach you at 7:00 am IST.',
        url: `${env.SITE_URL}/daily-quiz/`,
        tag: 'daily-quiz-welcome',
      },
      { topic: 'welcome', ttl: 300 },
    ).catch(() => undefined),
  );

  return json({ ok: true }, 201);
}

async function unsubscribe(request: Request, env: Env): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch (error) {
    return json({ error: 'invalid_json' }, 400);
  }

  const endpoint = (body as Record<string, unknown>)?.endpoint;
  if (typeof endpoint !== 'string') return json({ error: 'invalid_endpoint' }, 400);

  await env.SUBS.delete(await subscriptionKey(endpoint));
  return json({ ok: true });
}

export async function sendDaily(env: Env): Promise<{
  sent: number;
  removed: number;
  failed: number;
  deckSize: number;
}> {
  const feed = await loadFeed(env);
  if (!feed) throw new Error('Could not load ' + FEED_PATH);

  const question = questionForDay(feed, new Date());

  const url = `${env.SITE_URL}/daily-quiz/`;
  const payload = {
    title: "Today's nursing question is ready",
    body: question.question.length > 140 ? `${question.question.slice(0, 139)}…` : question.question,
    url,
    tag: 'daily-quiz',
    icon: `${env.SITE_URL}/icon-192x192.png`,
    badge: `${env.SITE_URL}/favicon-96x96.png`,
  };

  let sent = 0;
  let removed = 0;
  let failed = 0;
  let cursor: string | undefined;
  let listComplete = false;

  while (!listComplete) {
    const page = await env.SUBS.list({ prefix: 'sub:', cursor, limit: 500 });
    listComplete = page.list_complete;
    cursor = 'cursor' in page ? page.cursor : undefined;

    const batchSize = 20;
    for (let i = 0; i < page.keys.length; i += batchSize) {
      const batch = page.keys.slice(i, i + batchSize);
      await Promise.all(
        batch.map(async (entry) => {
          const raw = await env.SUBS.get(entry.name);
          if (!raw) return;

          let subscription: StoredSubscription;
          try {
            subscription = JSON.parse(raw) as StoredSubscription;
          } catch (error) {
            await env.SUBS.delete(entry.name);
            return;
          }

          try {
            const response = await pushTo(env, subscription, payload, { topic: 'daily-quiz' });
            if (response.ok) {
              sent += 1;
            } else if (response.status === 404 || response.status === 410) {
              await env.SUBS.delete(entry.name);
              removed += 1;
            } else if (response.status === 413) {
              // Payload too large for an old push service: still worth keeping.
              failed += 1;
            } else {
              failed += 1;
              console.warn('push rejected', response.status, entry.name);
            }
          } catch (error) {
            failed += 1;
          }
        }),
      );
    }
  }

  console.log(JSON.stringify({ event: 'daily_push', sent, removed, failed, deckSize: feed.deckSize }));
  return { sent, removed, failed, deckSize: feed.deckSize };
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const cors = corsHeaders(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    if (url.pathname === '/health') {
      // The site reads this from another origin to decide whether to show the
      // reminder card, so it needs CORS like the POST routes.
      return json({ ok: true, cron: CRON }, 200, cors);
    }

    if (url.pathname === '/subscribe' && request.method === 'POST') {
      const response = await subscribe(request, env, ctx);
      Object.entries(cors).forEach(([key, value]) => response.headers.set(key, value));
      return response;
    }

    if (url.pathname === '/unsubscribe' && request.method === 'POST') {
      const response = await unsubscribe(request, env);
      Object.entries(cors).forEach(([key, value]) => response.headers.set(key, value));
      return response;
    }

    return json({ error: 'not_found' }, 404, cors);
  },

  async scheduled(controller: ScheduledController, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(sendDaily(env));
  },
};
