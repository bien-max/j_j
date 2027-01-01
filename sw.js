// 인터넷이 없는 현장에서도 열리도록 비밀번호 화면을 보관함. 잠긴 앱(app.enc)은 비밀번호 화면이 직접 받아 보관함
const V = 'jjl-8c7b53882ca7', F = ['./', 'index.html', 'manifest.webmanifest', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x.startsWith('jj')).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method === 'GET' && u.origin === location.origin && !u.pathname.endsWith('/app.enc')) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
