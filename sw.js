// Service worker minimal: diperlukan agar bisa "Instal aplikasi" di Android.
// Tidak meng-cache apa pun (unduhan selalu lewat server).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
