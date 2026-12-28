import { useTranslation } from 'react-i18next'
import { AppointmentForm } from '../components/AppointmentForm'

export function NewAppointmentPage() {
  const { t } = useTranslation()

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">{t('pages.newTitle')}</h1>
      <AppointmentForm />
    </section>
  )
}
