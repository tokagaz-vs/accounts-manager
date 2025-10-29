import { describe, it, expect } from 'vitest'
import { validateAccount, validateLogin, validatePassword, validateLabelInput } from '@/utils/validation'
import type { Account } from '@/types/account'

describe('validateLogin', () => {
  it('должен вернуть ошибку для пустого логина', () => {
    expect(validateLogin('')).toBe('Логин обязателен')
    expect(validateLogin('   ')).toBe('Логин обязателен')
  })

  it('должен вернуть ошибку для слишком длинного логина', () => {
    const longLogin = 'a'.repeat(101)
    expect(validateLogin(longLogin)).toContain('Максимум')
  })

  it('должен вернуть undefined для валидного логина', () => {
    expect(validateLogin('admin')).toBeUndefined()
    expect(validateLogin('  admin  ')).toBeUndefined()
  })
})

describe('validatePassword', () => {
  it('должен вернуть undefined для LDAP независимо от пароля', () => {
    expect(validatePassword(null, 'LDAP')).toBeUndefined()
    expect(validatePassword('', 'LDAP')).toBeUndefined()
  })

  it('должен вернуть ошибку для пустого пароля при LOCAL', () => {
    expect(validatePassword('', 'LOCAL')).toBe('Пароль обязателен для локальной учетной записи')
    expect(validatePassword(null, 'LOCAL')).toBe('Пароль обязателен для локальной учетной записи')
  })

  it('должен вернуть ошибку для слишком длинного пароля', () => {
    const longPassword = 'a'.repeat(101)
    expect(validatePassword(longPassword, 'LOCAL')).toContain('Максимум')
  })

  it('должен вернуть undefined для валидного пароля', () => {
    expect(validatePassword('password123', 'LOCAL')).toBeUndefined()
  })
})

describe('validateLabelInput', () => {
  it('должен вернуть ошибку для слишком длинной метки', () => {
    const longLabel = 'a'.repeat(51)
    expect(validateLabelInput(longLabel)).toContain('Максимум')
  })

  it('должен вернуть undefined для валидной метки', () => {
    expect(validateLabelInput('admin; user')).toBeUndefined()
    expect(validateLabelInput('')).toBeUndefined()
  })
})

describe('validateAccount', () => {
  const createAccount = (overrides: Partial<Account> = {}): Account => ({
    id: '1',
    labelInput: '',
    labels: [],
    type: 'LOCAL',
    login: 'admin',
    password: 'password',
    ...overrides
  })

  it('должен вернуть valid: true для валидной LOCAL записи', () => {
    const account = createAccount()
    const result = validateAccount(account)
    expect(result.valid).toBe(true)
    expect(result.errors).toEqual({})
  })

  it('должен вернуть valid: true для валидной LDAP записи', () => {
    const account = createAccount({ type: 'LDAP', password: null })
    const result = validateAccount(account)
    expect(result.valid).toBe(true)
    expect(result.errors).toEqual({})
  })

  it('должен вернуть ошибки для пустого логина', () => {
    const account = createAccount({ login: '' })
    const result = validateAccount(account)
    expect(result.valid).toBe(false)
    expect(result.errors.login).toBeTruthy()
  })

  it('должен вернуть ошибки для пустого пароля при LOCAL', () => {
    const account = createAccount({ type: 'LOCAL', password: '' })
    const result = validateAccount(account)
    expect(result.valid).toBe(false)
    expect(result.errors.password).toBeTruthy()
  })

  it('НЕ должен требовать пароль для LDAP', () => {
    const account = createAccount({ type: 'LDAP', password: null })
    const result = validateAccount(account)
    expect(result.valid).toBe(true)
    expect(result.errors.password).toBeUndefined()
  })
})