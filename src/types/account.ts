// Тип учетной записи
// LDAP — пароль не требуется, хранится как null
// LOCAL — пароль обязателен

export type AccountType = 'LDAP' | 'LOCAL'

// Одна метка (нормализованное представление)

export interface Label {
    text: string
}

// учетная запись

export interface Account {
    id: string
    labelInput: string // сырой ввод для ui (пример: 'метка1'; 'метка2')
    labels: Label[] // номализованный массив [{text: 'метка1'}, {text: 'метка2'}]
    type: AccountType
    login: string
    password: string | null // null для LDAP, строка для LOCAL
}

//ошибки валидации полей учетной записи

export interface AccountErrors {
    labelInput?: string
    login?: string
    password?: string
}

// название типов для ui

export const ACCOUNT_TYPE_LABELS: Record<AccountType, string> = {
    LDAP: 'LDAP',
    LOCAL: 'Локальная'
}

// опции для селекта типа

export interface AccountTypeOption {
    value: AccountType
    label: string
}

export const ACCOUNT_TYPE_OPTIONS: AccountTypeOption[] = [
  { value: 'LDAP', label: 'LDAP' },
  { value: 'LOCAL', label: 'Локальная' }
]
