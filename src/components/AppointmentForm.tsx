import { useState, type FormEvent } from 'react'

interface FormValues {
  title: string
  clientName: string
  date: string
  time: string
  notes: string
}

const emptyValues: FormValues = {
  title: '',
  clientName: '',
  date: '',
  time: '',
  notes: '',
}

const inputClass = 'w-full rounded border bg-white px-3 py-2 text-sm'

export function AppointmentForm() {
  const [values, setValues] = useState<FormValues>(emptyValues)

  function handleChange(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    console.log('Form submitted:', values)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
