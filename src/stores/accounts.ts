import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { Account } from '@/types/account'
import { parseLabels } from '@/utils/labels'

// Ключ для хранения в localStorage, версия v1 для будущих миграций

const STORAGE_KEY = 'accounts-store-v1'

// интерфейс для сериализации в localStorage
interface PersistedState {
  version: number
  accounts: Account[]
}

// генерирует уникальный id для учетки

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

// создает пустную учетку с дефолтными значениями

function createEmptyAccount(): Account {
  return {
    id: generateId(),
    labelInput: '',
    labels: [],
    type: 'LOCAL',
    login: '',
    password: ''
  }
}

// загружает данные из localStorage с защитой от ошибок

function loadFromStorage(): Account[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw) as PersistedState

    // Проверка версии для миграций
    if (parsed.version !== 1) {
      console.warn('Unknown storage version, clearing data')
      return []
    }

    // Валидация структуры данных
    if (!Array.isArray(parsed.accounts)) {
      console.warn('Invalid accounts data, clearing')
      return []
    }

    return parsed.accounts
  } catch (error) {
    console.error('Failed to load accounts from localStorage:', error)
    return []
  }
}

// Сохраняет данные в localStorage

function saveToStorage(accounts: Account[]): void {
  try {
    const data: PersistedState = {
      version: 1,
      accounts
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (error) {
    console.error('Failed to save accounts to localStorage:', error)
  }
}

/**
 * Pinia Store для управления учетными записями
 * 
 * Функции:
 * - add(): добавить пустую запись в конец
 * - update(account): обновить существующую запись
 * - remove(id): удалить запись по ID
 */

export const useAccountsStore = defineStore('accounts', () => {
  // Состояние
  const accounts = ref<Account[]>([])

  // Гидратация из localStorage при инициализации
  const loadedAccounts = loadFromStorage()
  if (loadedAccounts.length > 0) {
    accounts.value = loadedAccounts
  } else {
    // Если нет сохраненных данных, создаем одну пустую запись для UX
    accounts.value = [createEmptyAccount()]
  }

  // Подписка на изменения для автосохранения
  watch(
    accounts,
    (newAccounts) => {
      saveToStorage(newAccounts)
    },
    { deep: true }
  )

  // Добавляет новую пустую учетную запись в конец списка
  
  function add(): void {
    accounts.value.push(createEmptyAccount())
  }

  // Обновляет существующую учетную запись

  function update(updatedAccount: Account): void {
    const index = accounts.value.findIndex(acc => acc.id === updatedAccount.id)
    if (index === -1) {
      console.warn(`Account with id ${updatedAccount.id} not found`)
      return
    }

// преобразуем labelInput в labels при сохранении
    const accountToSave: Account = {
      ...updatedAccount,
      labels: parseLabels(updatedAccount.labelInput)
    }

    accounts.value[index] = accountToSave
  }

  // Удаляет учетную запись по ID
 
  function remove(id: string): void {
    const index = accounts.value.findIndex(acc => acc.id === id)
    if (index === -1) {
      console.warn(`Account with id ${id} not found`)
      return
    }
    accounts.value.splice(index, 1)
  }

  // Находит учетную запись по ID

  function findById(id: string): Account | undefined {
    return accounts.value.find(acc => acc.id === id)
  }

  return {
    accounts,
    add,
    update,
    remove,
    findById
  }
})