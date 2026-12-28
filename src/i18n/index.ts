import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import pt from './pt.json'

export const LANGUAGE_STORAGE_KEY = '@scheduler:language:v1'
export const supportedLanguages = ['en', 'pt-BR'] as const

export type SupportedLanguage = (typeof supportedLanguages)[number]

function getInitialLanguage(): SupportedLanguage {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    const found = supportedLanguages.find((language) => language === saved)
    return found ?? 'en'
  } catch {
    return 'en'
  }
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    'pt-BR': { translation: pt },
  },
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
