import type { ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import {
  LANGUAGE_STORAGE_KEY,
  supportedLanguages,
  type SupportedLanguage,
} from '../i18n'

function isSupportedLanguage(value: string): value is SupportedLanguage {
  return supportedLanguages.some((language) => language === value)
}

export function SettingsPage() {
  const { t, i18n } = useTranslation()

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

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">{t('settings.title')}</h1>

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
    </section>
  )
}
