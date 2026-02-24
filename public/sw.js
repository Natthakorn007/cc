self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("circle-lab-v1").then(cache => {
      return cache.addAll([
        "/",
        "/index.html",
        "/assets/styles/main.css",
        "/src/app.js"
      ]);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});