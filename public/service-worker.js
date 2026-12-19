self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let message = {};
  try {
    message = event.data ? event.data.json() : {};
  } catch (error) {
    message = {};
  }

  const title = typeof message.title === "string" ? message.title : "Rappel de révision";
  const body = typeof message.body === "string"
    ? message.body
    : "C’est le moment de réviser pour l’examen civique.";
  event.waitUntil(self.registration.showNotification(title, {
    body,
    icon: "/icons/app-icon-192.png",
    badge: "/icons/app-icon-192.png",
    tag: "revision-civique-daily-reminder",
    renotify: true,
    vibrate: [200, 100, 200],
    data: { url: "/" }
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const url = new URL(event.notification.data?.url || "/", self.location.origin);
    if (url.origin !== self.location.origin) {
      return;
    }

    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if (new URL(client.url).origin === self.location.origin) {
        await client.focus();
        return;
      }
    }
    await self.clients.openWindow(url.href);
  })());
});
