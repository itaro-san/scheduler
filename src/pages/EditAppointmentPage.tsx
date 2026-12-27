import { Link, useParams } from 'react-router'
import { AppointmentForm } from '../components/AppointmentForm'
import { useAppointments } from '../context/useAppointments'

export function EditAppointmentPage() {
  const { id } = useParams()
  const { appointments } = useAppointments()

  const appointment = appointments.find((item) => item.id === id)

  if (!appointment) {
    return (
      <div>
        <h1 className="mb-2 text-2xl font-bold">Appointment not found</h1>
        <p className="mb-4 text-gray-600">
          This appointment does not exist or was deleted.
        </p>
        <Link to="/" className="text-blue-600 underline">
          Back to home
        </Link>
      </div>
    )
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Edit appointment</h1>
      <AppointmentForm appointment={appointment} />
    </section>
  )
}
