/* Obra360 — service worker
   Ao publicar uma nova versão do index.html, altere VERSAO abaixo (ex.: 2.0.1).
   O app mostrará o aviso "Nova versão disponível" e atualizará quando o usuário tocar em Atualizar.
   Os dados ficam no IndexedDB do navegador e NÃO são apagados na atualização. */
const VERSAO = '2.2.0';
const CACHE = 'obra360-' + VERSAO;
const ARQUIVOS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './lib/three-studio.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)));
  // Não chama skipWaiting automaticamente: o app pergunta ao usuário antes de trocar de versão.
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('obra360-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data && e.data.tipo === 'SKIP_WAITING') self.skipWaiting();
});

/* Estratégia: cache primeiro (funciona offline) com atualização em segundo plano
   para arquivos do próprio site. Requisições externas (Google Drive) não passam pelo cache. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const navegacao = req.mode === 'navigate';
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const chave = navegacao ? './index.html' : req;
      const emCache = await cache.match(chave, { ignoreSearch: navegacao });
      const daRede = fetch(req).then(r => {
        if (r && r.ok && r.type === 'basic') cache.put(chave, r.clone());
        return r;
      }).catch(() => null);
      if (emCache) { e.waitUntil(daRede); return emCache; }
      const r = await daRede;
      return r || (navegacao ? cache.match('./index.html') : new Response('', { status: 504, statusText: 'Offline' }));
    })
  );
});
