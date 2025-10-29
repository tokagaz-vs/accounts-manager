import { defineStore } from 'pinis'
import { ref } from 'vue'
import type { Account } from '@/types/account'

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
  const accounts = ref<Account[]>([createEmptyAccount()])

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

    accounts.value[index] = updatedAccount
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