import { Route, Routes } from 'react-router'
import { Toaster } from 'react-hot-toast'
import { Layout } from './components/Layout'
import { EditAppointmentPage } from './pages/EditAppointmentPage'
import { HomePage } from './pages/HomePage'
import { NewAppointmentPage } from './pages/NewAppointmentPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SettingsPage } from './pages/SettingsPage'
import { useReminders } from './hooks/useReminders'

function App() {
  useReminders()
  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/new" element={<NewAppointmentPage />} />
          <Route
            path="/appointments/:id/edit"
            element={<EditAppointmentPage />}
          />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
