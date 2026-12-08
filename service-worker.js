const CACHE_NAME = 'deutshflix-shell-v20';
const REMINDER_STATE_CACHE = 'deutshflix-reminder-state-v1';
const REMINDER_STATE_PATH = './deutshflix-reminder-state.json';
const SHELL_ASSETS = [
  './index.html',
  './data_free.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== REMINDER_STATE_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientsArr) => {
      for (const client of clientsArr) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./index.html');
    })
  );
});

self.addEventListener('message', (event) => {
  const data = event?.data;
  if (data && data.type === 'PURGE_ALL_CACHES') {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).catch(() => {})
    );
    return;
  }
  if (data && data.type === 'SHOW_STUDY_REMINDER' && self.registration?.showNotification) {
    event.waitUntil(
      self.registration.showNotification(data.title || 'Deutshflix', {
        body: data.body || '',
        icon: './icon-192.png',
        badge: './icon-192.png',
        tag: data.tag || 'deutshflix-daily-study',
        renotify: true,
        data: { url: './index.html' },
      }).catch(() => {})
    );
  }
});

self.addEventListener('periodicsync', (event) => {
  if (event.tag !== 'deutshflix-daily-study' || !self.registration?.showNotification) return;
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(REMINDER_STATE_CACHE);
      const res = await cache.match(REMINDER_STATE_PATH);
      const state = res ? await res.json() : null;
      if (!state || state.remindersEnabled === false) return;
      const todayStr = new Date().toISOString().slice(0, 10);
      if (state.lastReminderDay === todayStr) return;
      const lastTitle = state.lastLesson?.title ? String(state.lastLesson.title) : '';
      const lang = state.userLang || 'ma';
      let body = '';
      if (lastTitle) {
        if (lang === 'ar' || lang === 'ma') body = `واصل اليوم: ${lastTitle} · أكمل درسك اليومي الآن!`;
        else if (lang === 'fr') body = `Continuez aujourd'hui : ${lastTitle}`;
        else if (lang === 'de') body = `Heute weitermachen: ${lastTitle}`;
        else body = `Continue today: ${lastTitle}`;
      } else {
        if (lang === 'ar' || lang === 'ma') body = 'واصل اليوم التمرين في Deutshflix · درس واحد في اليوم يقربك للنجاح!';
        else if (lang === 'fr') body = "Continuez aujourd'hui sur Deutshflix !";
        else if (lang === 'de') body = 'Heute weiterüben mit Deutshflix!';
        else body = 'Continue your German practice today on Deutshflix!';
      }
      await self.registration.showNotification('Deutshflix · B1 / B2', {
        body,
        icon: './icon-192.png',
        badge: './icon-192.png',
        tag: 'deutshflix-daily-study',
        renotify: true,
        data: { url: './index.html' },
      });
      state.lastReminderDay = todayStr;
      state.updatedAt = Date.now();
      await cache.put(
        REMINDER_STATE_PATH,
        new Response(JSON.stringify(state), { headers: { 'Content-Type': 'application/json' } })
      );
    } catch {}
  })());
});

self.addEventListener('fetch', (event) => {
  const url = event.request.url || '';
  if (
    event.request.method !== 'GET' ||
    url.includes('supabase.co') ||
    url.includes('/api/') ||
    url.includes('googleapis.com')
  ) {
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
