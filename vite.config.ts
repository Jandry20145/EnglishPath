import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function offlineWorker(): Plugin {
  return {
    name: 'englishpath-offline-worker',
    generateBundle(_options, bundle) {
      const appFiles = Object.values(bundle).filter(file => /\.(js|css)$/.test(file.fileName)).map(file => `/${file.fileName}`)
      const version = appFiles.join('|').split('').reduce((hash, character) => Math.imul(hash ^ character.charCodeAt(0), 16777619), 2166136261).toString(36)
      const precache = JSON.stringify(['/', '/index.html', '/manifest.webmanifest', '/content/glossaries.json', ...appFiles])
      const source = `const CACHE='englishpath-${version}';\nconst PRECACHE=${precache};\nself.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(PRECACHE)).then(()=>self.skipWaiting()))});\nself.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('englishpath-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});\nself.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET'||request.headers.has('range')||new URL(request.url).origin!==self.location.origin)return;if(request.mode==='navigate'){event.respondWith(caches.match('/index.html').then(fallback=>fetch(request).then(response=>response.ok?response:fallback||response).catch(()=>fallback)));return}event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{if(response.status===200)event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,response.clone())));return response})))})`
      this.emitFile({ type: 'asset', fileName: 'sw.js', source })
    }
  }
}

export default defineConfig({ plugins: [react(), offlineWorker()] })
