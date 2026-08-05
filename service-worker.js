// Version 6 intentionally does not cache app files to prevent stale code on iPhone.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
