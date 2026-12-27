/* 새 주소로 옮겨서 예전 저장본을 정리한다 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.delete('balju-v1').then(() => self.registration.unregister())));
