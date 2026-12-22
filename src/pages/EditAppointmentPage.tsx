import { useParams } from 'react-router'

export function EditAppointmentPage() {
  const { id } = useParams()

  return <h1 className="text-2xl font-bold">Edit appointment: {id}</h1>
}
