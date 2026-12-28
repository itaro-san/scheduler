import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { AppointmentCard } from '../components/AppointmentCard'
import { useAppointments } from '../context/useAppointments'
import type { AppointmentStatus } from '../schemas/appointment.schema'

type StatusFilter = 'all' | AppointmentStatus

const filterValues: StatusFilter[] = ['all', 'pending', 'completed', 'canceled']

export function HomePage() {
  const { t } = useTranslation()
  const { appointments } = useAppointments()
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [search, setSearch] = useState('')

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase()

    const filtered = appointments.filter((item) => {
      const matchesStatus =
        statusFilter === 'all' || item.status === statusFilter
      const matchesSearch =
        term === '' ||
        item.title.toLowerCase().includes(term) ||
        item.clientName.toLowerCase().includes(term)

      return matchesStatus && matchesSearch
    })

    // Closest date and time first
    return filtered.sort((a, b) =>
      `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`),
    )
  }, [appointments, statusFilter, search])

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">{t('home.title')}</h1>

      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder={t('home.searchPlaceholder')}
        className="mb-3 w-full rounded border bg-white px-3 py-2 text-sm"
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {filterValues.map((value) => (
          <button
            key={value}
            onClick={() => setStatusFilter(value)}
            className={
              statusFilter === value
                ? 'rounded-full bg-blue-600 px-3 py-1 text-sm text-white'
                : 'rounded-full border bg-white px-3 py-1 text-sm text-gray-600 hover:border-blue-600'
            }
          >
            {value === 'all' ? t('home.filterAll') : t(`status.${value}`)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-lg border border-dashed bg-white p-8 text-center">
          <p className="mb-4 text-gray-600">
            {appointments.length === 0 ? t('home.empty') : t('home.noMatch')}
          </p>
          <Link
            to="/new"
            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            {t('home.create')}
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {visible.map((appointment) => (
            <AppointmentCard key={appointment.id} appointment={appointment} />
          ))}
        </ul>
      )}
    </section>
  )
}
