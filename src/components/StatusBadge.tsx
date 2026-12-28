import { useTranslation } from 'react-i18next'
import type { AppointmentStatus } from '../schemas/appointment.schema'

const styles: Record<AppointmentStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  completed: 'bg-green-100 text-green-800',
  canceled: 'bg-red-100 text-red-800',
}

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  const { t } = useTranslation()

  return (
    <span
      className={`rounded-full px-2 py-1 text-xs font-medium ${styles[status]}`}
    >
      {t(`status.${status}`)}
    </span>
  )
}
