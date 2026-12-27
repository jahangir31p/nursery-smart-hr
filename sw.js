// স্বয়ংক্রিয় ক্যাশ-ক্লিয়ারিং Service Worker (CACHE_VERSION বদলানোর দরকার নেই)

// Install: সাথে সাথে সক্রিয় হবে, কোনো কিছু ক্যাশ করে আটকে রাখবে না
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

// Activate: পুরনো যা কিছু ক্যাশ জমা আছে সব ডিলিট করবে
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Fetch: প্রতিবার সরাসরি সার্ভার (GitHub) থেকে একদম নতুন ভার্সন আনবে
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  event.respondWith(
    fetch(request, { cache: 'no-store' }).catch(() => caches.match(request))
  );
});
