"use strict";
/* Pontos Itapaci PWA — service worker.
   Cache SOMENTE do shell (HTML/manifest/ícones). Dados da API do
   Supabase (pontos, perfis, login, fotos e URLs assinadas) NUNCA são
   cacheados: vão sempre para a rede (origem diferente da do app),
   para não deixar dado sensível gravado no aparelho.
   v2: fotos dos pontos, aba Novidades e relatório PDF. */
var CACHE = "pontos-itapaci-shell-v2";
var SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var url = new URL(event.request.url);
  // API e qualquer outra origem: rede direta, sem cache.
  if (url.origin !== self.location.origin) return;
  if (event.request.method !== "GET") return;

  // Navegação: rede primeiro (pega versão nova), cache como reserva offline.
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).then(function (resp) {
        var copy = resp.clone();
        caches.open(CACHE).then(function (cache) { cache.put("./index.html", copy); });
        return resp;
      }).catch(function () {
        return caches.match("./index.html");
      })
    );
    return;
  }
  // Arquivos do shell: cache primeiro, rede como reserva.
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      return cached || fetch(event.request);
    })
  );
});
