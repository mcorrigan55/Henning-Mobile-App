
const CACHE_NAME = "henning-v01";

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME));
}); 

self.addEventListener("fetch", event => {
  event.respondWith(
    fetch(event.request).catch(() =>
      new Response("Offline")
    )
  );
});




