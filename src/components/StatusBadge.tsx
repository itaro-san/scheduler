import type { AppointmentStatus } from '../schemas/appointment.schema'

const styles: Record<AppointmentStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  completed: 'bg-green-100 text-green-800',
  canceled: 'bg-red-100 text-red-800',
}

const labels: Record<AppointmentStatus, string> = {
  pending: 'Pending',
  completed: 'Completed',
  canceled: 'Canceled',
}

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span
      className={`rounded-full px-2 py-1 text-xs font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}
