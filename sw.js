const CACHE_NAME = 'estoque-cache-v1';

// Instalação do Service Worker
self.addEventListener('install', (event) => {
    // Força o SW a se tornar ativo imediatamente
    self.skipWaiting();
});

// Ativação
self.addEventListener('activate', (event) => {
    // Reivindica o controle de todas as páginas abertas imediatamente
    return self.clients.claim();
});

// Interceptação de requisições
self.addEventListener('fetch', (event) => {
    // Estratégia simples: tenta rede primeiro. 
    // Em um app offline completo, aqui você serviria os arquivos do cache.
    event.respondWith(
        fetch(event.request).catch(() => {
            // Se falhar (offline), poderia retornar uma página de fallback aqui
            // return caches.match(event.request);
        })
    );
});
