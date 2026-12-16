import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type {
  Appointment,
  AppointmentFormData,
} from '../schemas/appointment.schema'
import { loadAppointments, saveAppointments } from '../utils/storage'
import {
  AppointmentsContext,
  type AppointmentChanges,
  type AppointmentsContextValue,
} from './AppointmentsContext'

export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] =
    useState<Appointment[]>(loadAppointments)

  // Every change in the list is saved to Local Storage right away
  useEffect(() => {
    saveAppointments(appointments)
  }, [appointments])

  const addAppointment = useCallback((data: AppointmentFormData) => {
    const appointment: Appointment = {
      ...data,
      id: crypto.randomUUID(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    setAppointments((current) => [...current, appointment])
  }, [])

  const updateAppointment = useCallback(
    (id: string, changes: AppointmentChanges) => {
      setAppointments((current) =>
        current.map((item) =>
          item.id === id ? { ...item, ...changes } : item,
        ),
      )
    },
    [],
  )

  const deleteAppointment = useCallback((id: string) => {
    setAppointments((current) => current.filter((item) => item.id !== id))
  }, [])

  const hasTimeConflict = useCallback(
    (date: string, time: string, ignoreId?: string) =>
      appointments.some(
        (item) =>
          item.id !== ignoreId &&
          item.status === 'pending' &&
          item.date === date &&
          item.time === time,
      ),
    [appointments],
  )

  const value = useMemo<AppointmentsContextValue>(
    () => ({
      appointments,
      addAppointment,
      updateAppointment,
      deleteAppointment,
      hasTimeConflict,
    }),
    [
      appointments,
      addAppointment,
      updateAppointment,
      deleteAppointment,
      hasTimeConflict,
    ],
  )

  return (
    <AppointmentsContext.Provider value={value}>
      {children}
    </AppointmentsContext.Provider>
  )
}
