<template>
  <div class="accounts-list">
    <!-- Заголовок и кнопка добавления -->
    <div class="header">
      <h1 class="title">Управление учетными записями</h1>
      <el-button
        type="primary"
        :icon="Plus"
        @click="handleAdd"
        aria-label="Добавить новую учетную запись"
      >
        Добавить запись
      </el-button>
    </div>

    <!-- Подсказка (helper) для работы с метками -->
    <div class="helper-section">
      <el-alert
        title="Как использовать метки"
        type="info"
        :closable="false"
        show-icon
      >
        <p>
          Метки помогают классифицировать учетные записи. Вы можете указать несколько меток,
          разделяя их точкой с запятой <strong>;</strong>
        </p>
        <p class="helper-example">
          Пример: <code>admin; системная; важная</code> создаст три отдельные метки.
        </p>
      </el-alert>
    </div>

    <!-- Список учетных записей -->
    <div v-if="accountsStore.accounts.length === 0" class="empty-state">
      <p>Нет учетных записей. Нажмите «Добавить запись», чтобы создать первую.</p>
    </div>

    <div v-else class="accounts-grid">
      <AccountFormItem
        v-for="account in accountsStore.accounts"
        :key="account.id"
        :account="account"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ElButton, ElAlert } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { useAccountsStore } from '@/stores/accounts'
import AccountFormItem from './AccountFormItem.vue'

const accountsStore = useAccountsStore()

/**
 * Добавляет новую пустую учетную запись в конец списка
 */
function handleAdd(): void {
  accountsStore.add()
}
</script>

<style scoped>
.accounts-list {
  max-width: 800px;
  margin: 0 auto;
  padding: 24px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.title {
  font-size: 28px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}

.helper-section {
  margin-bottom: 24px;
}

.helper-example {
  margin-top: 8px;
  font-size: 13px;
}

.helper-example code {
  background-color: #f5f7fa;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: monospace;
}

.empty-state {
  text-align: center;
  padding: 48px 24px;
  color: #909399;
  font-size: 16px;
}

.accounts-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>