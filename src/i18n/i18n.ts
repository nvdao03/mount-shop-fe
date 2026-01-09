import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import REGISTER_VI from '../locales/vi/register.json'
import REGISTER_EN from '../locales/en/register.json'
import { getLanguage } from '../utils/auth'

export const resources = {
  vi: {
    register: REGISTER_VI
  },
  en: {
    register: REGISTER_EN
  }
}

export const defaultNS = 'home'

i18n.use(initReactI18next).init({
  resources,
  lng: getLanguage() || 'vi',
  ns: ['register'],
  fallbackLng: 'vi',
  defaultNS,
  interpolation: {
    escapeValue: false
  }
})
