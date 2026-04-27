const SW_NOTIFICATION_PATH = '/sw/notifications-sw.js'

export const registerNotificationServiceWorker = async () => {
  if (!('serviceWorker' in navigator)) {
    return null
  }

  try {
    return await navigator.serviceWorker.register(SW_NOTIFICATION_PATH)
  } catch (error) {
    console.error('Service worker registration failed:', error)
    return null
  }
}

export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    return 'unsupported'
  }

  if (Notification.permission === 'granted') {
    return 'granted'
  }

  return Notification.requestPermission()
}

export const pushNewPatientNotification = async (patientName: string) => {
  if (
    !('serviceWorker' in navigator) ||
    !('Notification' in window) ||
    Notification.permission !== 'granted'
  ) {
    return false
  }

  const registration = await navigator.serviceWorker.ready

  registration.active?.postMessage({
    type: 'SHOW_NOTIFICATION',
    title: 'New Patient Added',
    options: {
      body: `${patientName} added successfully`,
      icon: '/vite.svg',
      badge: '/vite.svg',
      tag: 'patient-added',
      renotify: true,
    },
  })

  return true
}
