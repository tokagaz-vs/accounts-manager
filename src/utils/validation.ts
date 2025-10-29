import type { Account, AccountErrors } from '@/types/account'

// Максимальные длины полей

export const MAX_LENGTHS = {
  LABEL_INPUT: 50,
  LOGIN: 100,
  PASSWORD: 100
} as const

/**
 * Валидирует учетную запись по всем правилам ТЗ
 * 
 * Правила:
 * - labelInput: необязательно, максимум 50 символов
 * - login: обязательно, максимум 100 символов, не пустое после trim
 * - password: обязательно только для type === 'LOCAL', максимум 100 символов
 * @param account - учетная запись для валидации
 * @returns объект { valid: boolean, errors: AccountErrors }
 */

export function validateAccount(account: Account): {
  valid: boolean
  errors: AccountErrors
} {
  const errors: AccountErrors = {}

// Валидация labelInput

  if (account.labelInput.length > MAX_LENGTHS.LABEL_INPUT) {
    errors.labelInput = `Максимум ${MAX_LENGTHS.LABEL_INPUT} символов`
  }

// Валидация login

  const trimmedLogin = account.login.trim()
  if (!trimmedLogin) {
    errors.login = 'Логин обязателен'
  } else if (trimmedLogin.length > MAX_LENGTHS.LOGIN) {
    errors.login = `Максимум ${MAX_LENGTHS.LOGIN} символов`
  }

// Валидация password (только для LOCAL)

  if (account.type === 'LOCAL') {
    const trimmedPassword = (account.password || '').trim()
    if (!trimmedPassword) {
      errors.password = 'Пароль обязателен для локальной учетной записи'
    } else if (trimmedPassword.length > MAX_LENGTHS.PASSWORD) {
      errors.password = `Максимум ${MAX_LENGTHS.PASSWORD} символов`
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  }
}

// Валидирует только поле labelInput

export function validateLabelInput(labelInput: string): string | undefined {
  if (labelInput.length > MAX_LENGTHS.LABEL_INPUT) {
    return `Максимум ${MAX_LENGTHS.LABEL_INPUT} символов`
  }
  return undefined
}

// Валидирует только поле login

export function validateLogin(login: string): string | undefined {
  const trimmed = login.trim()
  if (!trimmed) {
    return 'Логин обязателен'
  }
  if (trimmed.length > MAX_LENGTHS.LOGIN) {
    return `Максимум ${MAX_LENGTHS.LOGIN} символов`
  }
  return undefined
}

// Валидирует только поле password с учетом типа

export function validatePassword(
  password: string | null,
  type: Account['type']
): string | undefined {
  if (type === 'LDAP') {
    return undefined // для LDAP пароль не валидируется
  }

  const trimmed = (password || '').trim()
  if (!trimmed) {
    return 'Пароль обязателен для локальной учетной записи'
  }
  if (trimmed.length > MAX_LENGTHS.PASSWORD) {
    return `Максимум ${MAX_LENGTHS.PASSWORD} символов`
  }
  return undefined
}