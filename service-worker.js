const CACHE_NAME = 'kanz-pwa-cache-v1';
const urlsToCache = [
    '/3end/',
    '/3end/index.html',
    '/3end/manifest.json',
    '/3end/icon-192x192.png',
    '/3end/icon-512x512.png'
];

// عند تثبيت التطبيق، قم بحفظ الملفات الأساسية في ذاكرة الهاتف
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(urlsToCache))
    );
});

// عند طلب أي ملف، ابحث عنه في الذاكرة أولاً لزيادة السرعة
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => response || fetch(event.request))
    );
});