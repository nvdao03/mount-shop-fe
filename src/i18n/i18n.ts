import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import REGISTER_VI from '../locales/vi/register.json'
import REGISTER_EN from '../locales/en/register.json'
import LOGIN_VI from '../locales/vi/login.json'
import LOGIN_EN from '../locales/en/login.json'
import FOOTER_VI from '../locales/vi/components/footer.json'
import FOOTER_EN from '../locales/en/components/footer.json'
import HEADER_VI from '../locales/vi/components/header.json'
import HEADER_EN from '../locales/en/components/header.json'
import FORGOT_PASSWORD_VI from '../locales/vi/forgot-password.json'
import FORGOT_PASSWORD_EN from '../locales/en/forgot-password.json'
import RESET_PASSWORD_VI from '../locales/vi/reset-password.json'
import RESET_PASSWORD_EN from '../locales/en/reset-password.json'
import VERIFY_FORGOT_PASSWORD_VI from '../locales/vi/verify-forgot-password.json'
import VERIFY_FORGOT_PASSWORD_EN from '../locales/en/verify-forgot-password.json'
import { getLanguage } from '../utils/auth'

export const resources = {
  vi: {
    register: REGISTER_VI,
    login: LOGIN_VI,
    footer: FOOTER_VI,
    header: HEADER_VI,
    forgot_password: FORGOT_PASSWORD_VI,
    reset_password: RESET_PASSWORD_VI,
    verify_forgot_password: VERIFY_FORGOT_PASSWORD_VI
  },
  en: {
    register: REGISTER_EN,
    login: LOGIN_EN,
    footer: FOOTER_EN,
    header: HEADER_EN,
    forgot_password: FORGOT_PASSWORD_EN,
    reset_password: RESET_PASSWORD_EN,
    verify_forgot_password: VERIFY_FORGOT_PASSWORD_EN
  }
}

export const defaultNS = 'home'

i18n.use(initReactI18next).init({
  resources,
  lng: getLanguage() || 'vi',
  ns: ['register', 'login', 'footer', 'header', 'forgot_password', 'reset_password', 'verify_forgot_password'],
  fallbackLng: 'vi',
  defaultNS,
  interpolation: {
    escapeValue: false
  }
})
