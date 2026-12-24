import type { Appointment } from '../schemas/appointment.schema'
import { StatusBadge } from './StatusBadge'

export function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const { title, clientName, date, time, notes, status } = appointment

  return (
    <li className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-semibold">{title}</h2>
        <StatusBadge status={status} />
      </div>

      <p className="text-sm text-gray-600">{clientName}</p>
      <p className="mt-2 text-sm">
        {date} at {time}
      </p>

      {notes && <p className="mt-2 text-sm text-gray-500">{notes}</p>}
    </li>
  )
}
