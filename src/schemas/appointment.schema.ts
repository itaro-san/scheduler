import { z } from 'zod'

export const appointmentStatusSchema = z.enum([
  'pending',
  'completed',
  'canceled',
])

export const appointmentBaseSchema = z.object({
  title: z.string().trim().min(3, 'validation.titleMin'),
  clientName: z.string().trim().min(2, 'validation.clientNameMin'),
  date: z.string().min(1, 'validation.dateRequired'),
  time: z.string().min(1, 'validation.timeRequired'),
  notes: z.string().max(300, 'validation.notesMax').optional(),
})

// Used by the form: also blocks dates/times in the past
export const appointmentFormSchema = appointmentBaseSchema.refine(
  ({ date, time }) => new Date(`${date}T${time}`).getTime() > Date.now(),
  { message: 'validation.pastDate', path: ['date'] },
)

// Used for stored data: past appointments are valid here
export const appointmentSchema = appointmentBaseSchema.extend({
  id: z.string(),
  status: appointmentStatusSchema,
  createdAt: z.string(),
})

export const appointmentListSchema = z.array(appointmentSchema)

export type AppointmentStatus = z.infer<typeof appointmentStatusSchema>
export type AppointmentFormData = z.infer<typeof appointmentFormSchema>
export type Appointment = z.infer<typeof appointmentSchema>
