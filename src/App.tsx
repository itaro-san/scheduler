import { useAppointments } from './context/useAppointments'

function App() {
  const { appointments, addAppointment } = useAppointments()

  return (
    <div className="p-6">
      <button
        className="rounded bg-blue-600 px-4 py-2 text-white"
        onClick={() =>
          addAppointment({
            title: 'Haircut',
            clientName: 'Maria',
            date: '2030-01-01',
            time: '10:00',
          })
        }
      >
        Add test appointment
      </button>
      <p className="mt-4">Total: {appointments.length}</p>
    </div>
  )
}

export default App
