import { useState, type ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import {
  LANGUAGE_STORAGE_KEY,
  supportedLanguages,
  type SupportedLanguage,
} from '../i18n'

type PermissionState = NotificationPermission | 'unsupported'

function isSupportedLanguage(value: string): value is SupportedLanguage {
  return supportedLanguages.some((language) => language === value)
}

function readPermission(): PermissionState {
  return typeof Notification === 'undefined'
    ? 'unsupported'
    : Notification.permission
}

export function SettingsPage() {
  const { t, i18n } = useTranslation()
  const [permission, setPermission] = useState<PermissionState>(readPermission)

  function handleLanguageChange(event: ChangeEvent<HTMLSelectElement>) {
    const language = event.target.value
    if (!isSupportedLanguage(language)) return

    void i18n.changeLanguage(language)

    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    } catch {
      // Storage blocked: the language still changes, but is not remembered
    }
  }

  async function handleRequestPermission() {
    if (typeof Notification === 'undefined') return

    const result = await Notification.requestPermission()
    setPermission(result)
  }

  function handleTestNotification() {
    if (permission !== 'granted') return

    new Notification(t('notifications.testTitle'), {
      body: t('notifications.testBody'),
    })
  }

  return (
    <section className="space-y-8">
      <h1 className="text-2xl font-bold">{t('settings.title')}</h1>

      <div>
        <label htmlFor="language" className="mb-1 block text-sm font-medium">
          {t('settings.language')}
        </label>
        <select
          id="language"
          value={i18n.resolvedLanguage}
          onChange={handleLanguageChange}
          className="w-full rounded border bg-white px-3 py-2 text-sm"
        >
          <option value="en">{t('settings.english')}</option>
          <option value="pt-BR">{t('settings.portuguese')}</option>
        </select>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold">
          {t('notifications.title')}
        </h2>

        <p className="mb-3 text-sm">
          {t('notifications.permission')}:{' '}
          <span className="font-medium">
            {t(`notifications.${permission}`)}
          </span>
        </p>

        {permission === 'denied' && (
          <p className="mb-3 text-sm text-red-600">
            {t('notifications.deniedHelp')}
          </p>
        )}

        <div className="flex flex-wrap gap-2 text-sm">
          <button
            onClick={() => void handleRequestPermission()}
            disabled={permission !== 'default'}
            className="rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t('notifications.request')}
          </button>
          <button
            onClick={handleTestNotification}
            disabled={permission !== 'granted'}
            className="rounded border px-3 py-2 text-gray-700 hover:border-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t('notifications.test')}
          </button>
        </div>
      </div>
    </section>
  )
}
