self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('message', (event) => {
  const payload = event.data

  if (!payload || payload.type !== 'SHOW_NOTIFICATION') {
    return
  }

  const title = payload.title || 'CareOps Pro'
  const options = payload.options || {}

  event.waitUntil(self.registration.showNotification(title, options))
})
