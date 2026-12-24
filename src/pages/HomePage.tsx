import { useMemo } from 'react'
import { Link } from 'react-router'
import { AppointmentCard } from '../components/AppointmentCard'
import { useAppointments } from '../context/useAppointments'

export function HomePage() {
  const { appointments } = useAppointments()

  // Closest date and time first
  const sorted = useMemo(
    () =>
      [...appointments].sort((a, b) =>
        `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`),
      ),
    [appointments],
  )

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Appointments</h1>

      {sorted.length === 0 ? (
        <div className="rounded-lg border border-dashed bg-white p-8 text-center">
          <p className="mb-4 text-gray-600">No appointments yet.</p>
          <Link
            to="/new"
            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Create appointment
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {sorted.map((appointment) => (
            <AppointmentCard key={appointment.id} appointment={appointment} />
          ))}
        </ul>
      )}
    </section>
  )
}
