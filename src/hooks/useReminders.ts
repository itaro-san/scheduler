import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useAppointments } from '../context/useAppointments'

const CHECK_INTERVAL_MS = 60_000
const REMINDER_WINDOW_MS = 15 * 60_000

export function useReminders() {
  const { t } = useTranslation()
  const { appointments } = useAppointments()

  // Remembers which appointments were already notified
  const notified = useRef(new Set<string>())

  useEffect(() => {
    function checkReminders() {
      if (typeof Notification === 'undefined') return
      if (Notification.permission !== 'granted') return

      const now = Date.now()

      for (const item of appointments) {
        if (item.status !== 'pending') continue

        const startsAt = new Date(`${item.date}T${item.time}`).getTime()
        const diff = startsAt - now

        // Only appointments that start within the next 15 minutes
        if (diff <= 0 || diff > REMINDER_WINDOW_MS) continue

        // The key changes if the date or time is edited
        const key = `${item.id}|${item.date}T${item.time}`
        if (notified.current.has(key)) continue

        notified.current.add(key)

        new Notification(t('notifications.reminderTitle'), {
          body: t('notifications.reminderBody', {
            title: item.title,
            client: item.clientName,
            time: item.time,
          }),
        })
      }
    }

    checkReminders()
    const intervalId = setInterval(checkReminders, CHECK_INTERVAL_MS)

    return () => clearInterval(intervalId)
  }, [appointments, t])
}
