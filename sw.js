self.addEventListener('push', e => {
  e.waitUntil(self.registration.showNotification('drink waterr beebooo 💧', {
    body: 'paani piyo jaanu, then fill your jar hehe',
    icon: 'icon-192.png', vibrate: [200, 100, 200], tag: 'paani', renotify: true
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(w => w[0] ? w[0].focus() : clients.openWindow('/')));
});
