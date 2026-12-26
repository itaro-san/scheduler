import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import { useAppointments } from '../context/useAppointments'
import { appointmentFormSchema } from '../schemas/appointment.schema'

interface FormValues {
  title: string
  clientName: string
  date: string
  time: string
  notes: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const emptyValues: FormValues = {
  title: '',
  clientName: '',
  date: '',
  time: '',
  notes: '',
}

// Temporary texts: in Phase 4 these keys will be translated with i18n
const errorMessages: Record<string, string> = {
  'validation.titleMin': 'Title must have at least 3 characters.',
  'validation.clientNameMin': 'Client name must have at least 2 characters.',
  'validation.dateRequired': 'Date is required.',
  'validation.timeRequired': 'Time is required.',
  'validation.notesMax': 'Notes can have at most 300 characters.',
  'validation.pastDate': 'Date and time cannot be in the past.',
  'validation.timeConflict': 'There is already an appointment at this time.',
}

const inputClass = 'w-full rounded border bg-white px-3 py-2 text-sm'

function ErrorText({ message }: { message?: string }) {
  if (!message) return null

  return (
    <p className="mt-1 text-sm text-red-600">
      {errorMessages[message] ?? message}
    </p>
  )
}

export function AppointmentForm() {
  const navigate = useNavigate()
  const { addAppointment, hasTimeConflict } = useAppointments()

  const [values, setValues] = useState<FormValues>(emptyValues)
  const [errors, setErrors] = useState<FormErrors>({})

  function handleChange(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = appointmentFormSchema.safeParse({
      ...values,
      notes: values.notes.trim() || undefined,
    })

    if (!result.success) {
      const newErrors: FormErrors = {}

      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof FormValues
        // Keep only the first error of each field
        if (!newErrors[field]) newErrors[field] = issue.message
      }

      setErrors(newErrors)
      toast.error('Please fix the highlighted fields.')
      return
    }

    if (hasTimeConflict(result.data.date, result.data.time)) {
      setErrors({ time: 'validation.timeConflict' })
      return
    }

    addAppointment(result.data)
    toast.success('Appointment created!')
    navigate('/')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          Title / service
        </label>
        <input
          id="title"
          value={values.title}
          onChange={(event) => handleChange('title', event.target.value)}
          className={inputClass}
        />
        <ErrorText message={errors.title} />
      </div>

      <div>
        <label htmlFor="clientName" className="mb-1 block text-sm font-medium">
          Client name
        </label>
        <input
          id="clientName"
          value={values.clientName}
          onChange={(event) => handleChange('clientName', event.target.value)}
          className={inputClass}
        />
        <ErrorText message={errors.clientName} />
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label htmlFor="date" className="mb-1 block text-sm font-medium">
            Date
          </label>
          <input
            id="date"
            type="date"
            value={values.date}
            onChange={(event) => handleChange('date', event.target.value)}
            className={inputClass}
          />
          <ErrorText message={errors.date} />
        </div>

        <div className="flex-1">
          <label htmlFor="time" className="mb-1 block text-sm font-medium">
            Time
          </label>
          <input
            id="time"
            type="time"
            value={values.time}
            onChange={(event) => handleChange('time', event.target.value)}
            className={inputClass}
          />
          <ErrorText message={errors.time} />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="mb-1 block text-sm font-medium">
          Notes (optional)
        </label>
        <textarea
          id="notes"
          rows={3}
          value={values.notes}
          onChange={(event) => handleChange('notes', event.target.value)}
          className={inputClass}
        />
        <ErrorText message={errors.notes} />
      </div>

      <button
        type="submit"
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Save appointment
      </button>
    </form>
  )
}
