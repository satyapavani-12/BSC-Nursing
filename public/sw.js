/* Service worker for the daily quiz reminder.
   Kept tiny on purpose: it only shows the notification and routes the click
   back to the quiz. No caching, no offline shell. */

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (error) {
    payload = {};
  }

  const title = payload.title || "Today's nursing question is ready";
  const url = payload.url || '/daily-quiz/';

  event.waitUntil(
    self.registration.showNotification(title, {
      body: payload.body || 'Tap to answer the question of the day.',
      icon: payload.icon || '/icon-192x192.png',
      badge: payload.badge || '/favicon-96x96.png',
      // Same tag: a late or duplicate push replaces the pending one.
      tag: payload.tag || 'daily-quiz',
      data: { url },
      lang: 'en-IN',
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const target = new URL(
    (event.notification.data && event.notification.data.url) || '/daily-quiz/',
    self.location.origin,
  ).href;

  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of windows) {
        if (client.url === target && 'focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
      return undefined;
    })(),
  );
});
