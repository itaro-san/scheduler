import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import { Link } from 'react-router'
import { useAppointments } from '../context/useAppointments'
import type { Appointment } from '../schemas/appointment.schema'
import { StatusBadge } from './StatusBadge'

export function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const { t } = useTranslation()
  const { updateAppointment, deleteAppointment } = useAppointments()
  const { id, title, clientName, date, time, notes, status } = appointment

  function handleComplete() {
    updateAppointment(id, { status: 'completed' })
    toast.success(t('card.toastCompleted'))
  }

  function handleCancel() {
    updateAppointment(id, { status: 'canceled' })
    toast.success(t('card.toastCanceled'))
  }

  function handleDelete() {
    const confirmed = window.confirm(t('card.confirmDelete'))
    if (!confirmed) return

    deleteAppointment(id)
    toast.success(t('card.toastDeleted'))
  }

  return (
    <li className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-semibold">{title}</h2>
        <StatusBadge status={status} />
      </div>

      <p className="text-sm text-gray-600">{clientName}</p>
      <p className="mt-2 text-sm">{t('card.dateTime', { date, time })}</p>

      {notes && <p className="mt-2 text-sm text-gray-500">{notes}</p>}

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        {status === 'pending' && (
          <>
            <button
              onClick={handleComplete}
              className="rounded bg-green-600 px-3 py-1 text-white hover:bg-green-700"
            >
              {t('card.complete')}
            </button>
            <button
              onClick={handleCancel}
              className="rounded bg-yellow-500 px-3 py-1 text-white hover:bg-yellow-600"
            >
              {t('card.cancel')}
            </button>
          </>
        )}
        <Link
          to={`/appointments/${id}/edit`}
          className="rounded border px-3 py-1 text-gray-700 hover:border-blue-600"
        >
          {t('card.edit')}
        </Link>
        <button
          onClick={handleDelete}
          className="rounded border border-red-300 px-3 py-1 text-red-600 hover:bg-red-50"
        >
          {t('card.delete')}
        </button>
      </div>
    </li>
  )
}
