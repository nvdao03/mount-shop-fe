import * as yup from 'yup'
import { AUTH_MESSAGE } from '../constants/message'

export const schemaLogin = yup.object({
  email: yup.string().trim().email('error.login.email_invalid').required('error.login.email_required'),
  password: yup
    .string()
    .trim()
    .min(6, 'error.login.password_min')
    .max(180, 'error.login.password_invalid_length')
    .required('error.login.password_required')
})

export const schemaRegister = yup.object({
  email: yup.string().trim().email('error.register.email_invalid').required('error.register.email_required'),
  full_name: yup
    .string()
    .trim()
    .min(6, 'error.register.full_name_min')
    .max(180, 'error.register.full_name_invalid_length')
    .required('error.register.full_name_required'),
  password: yup
    .string()
    .trim()
    .min(6, 'error.register.password_min')
    .max(180, 'error.register.password_invalid_length')
    .required('error.register.password_required'),
  confirm_password: yup
    .string()
    .trim()
    .min(6, 'error.register.confirm_password_min')
    .max(180, 'error.register.confirm_password_invalid_length')
    .oneOf([yup.ref('password')], 'error.register.confirm_password_not_match')
    .required('error.register.confirm_password_required')
})

export const schemaChangePassword = yup.object({
  current_password: yup
    .string()
    .trim()
    .min(6, AUTH_MESSAGE.PASSWORD_INVALID_MIN_LENGTH)
    .max(180, AUTH_MESSAGE.PASSWORD_INVALID_LENGTH)
    .required(AUTH_MESSAGE.PASSWORD_REQUIRED),
  new_password: yup
    .string()
    .trim()
    .min(6, AUTH_MESSAGE.PASSWORD_INVALID_MIN_LENGTH)
    .max(180, AUTH_MESSAGE.PASSWORD_INVALID_LENGTH)
    .required(AUTH_MESSAGE.PASSWORD_REQUIRED),
  confirm_password: yup
    .string()
    .trim()
    .min(6, AUTH_MESSAGE.PASSWORD_INVALID_MIN_LENGTH)
    .max(180, AUTH_MESSAGE.PASSWORD_INVALID_LENGTH)
    .required(AUTH_MESSAGE.PASSWORD_REQUIRED)
    .oneOf([yup.ref('new_password')], AUTH_MESSAGE.CONFIRM_PASSWORD_INVALID)
})

export const schemaForgotPassword = yup.object({
  email: yup
    .string()
    .trim()
    .email('error.forgot_password.email_invalid')
    .required('error.forgot_password.email_required')
})

export const schemaResetPassword = yup.object({
  password: yup
    .string()
    .trim()
    .min(6, 'error.reset_password.password_min')
    .max(180, 'error.reset_password.password_invalid_length')
    .required('error.reset_password.Password_required'),
  confirm_password: yup
    .string()
    .trim()
    .min(6, 'error.reset_password.confirm_password_min')
    .max(180, 'error.reset_password.confirm_password_invalid_length')
    .required('error.reset_password.confirm_password_required')
    .oneOf([yup.ref('password')], 'error.reset_password.confirm_password_not_match')
})

export type TypeSchemaLogin = yup.InferType<typeof schemaLogin>
export type TypeSchemaRegister = yup.InferType<typeof schemaRegister>
export type TypeSchemaChangePassword = yup.InferType<typeof schemaChangePassword>
export type TypeSchemaForgotPassword = yup.InferType<typeof schemaForgotPassword>
export type TypeSchemaResetPassword = yup.InferType<typeof schemaResetPassword>
