import { createContext } from 'react'
import type {
  Appointment,
  AppointmentFormData,
} from '../schemas/appointment.schema'

export type AppointmentChanges = Partial<Omit<Appointment, 'id' | 'createdAt'>>

export interface AppointmentsContextValue {
  appointments: Appointment[]
  addAppointment: (data: AppointmentFormData) => void
  updateAppointment: (id: string, changes: AppointmentChanges) => void
  deleteAppointment: (id: string) => void
  hasTimeConflict: (date: string, time: string, ignoreId?: string) => boolean
}

export const AppointmentsContext =
  createContext<AppointmentsContextValue | null>(null)
