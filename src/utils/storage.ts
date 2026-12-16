import {
  appointmentListSchema,
  type Appointment,
} from '../schemas/appointment.schema'

export const APPOINTMENTS_STORAGE_KEY = '@scheduler:appointments:v1'

export function loadAppointments(): Appointment[] {
  try {
    const raw = localStorage.getItem(APPOINTMENTS_STORAGE_KEY)
    if (!raw) return []

    const result = appointmentListSchema.safeParse(JSON.parse(raw))
    return result.success ? result.data : []
  } catch {
    // Corrupted JSON or storage unavailable: start with an empty list
    return []
  }
}

export function saveAppointments(appointments: Appointment[]): void {
  try {
    localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(appointments))
  } catch {
    // Storage full or blocked: the app keeps working in memory
  }
}
