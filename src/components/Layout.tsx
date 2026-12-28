import { useTranslation } from 'react-i18next'
import { NavLink, Outlet } from 'react-router'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'font-semibold text-blue-600' : 'text-gray-600 hover:text-blue-600'

export function Layout() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-3xl gap-6 p-4">
          <NavLink to="/" end className={linkClass}>
            {t('nav.home')}
          </NavLink>
          <NavLink to="/new" className={linkClass}>
            {t('nav.new')}
          </NavLink>
          <NavLink to="/settings" className={linkClass}>
            {t('nav.settings')}
          </NavLink>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl p-4">
        <Outlet />
      </main>
    </div>
  )
}
