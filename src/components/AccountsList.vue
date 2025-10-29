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

    <!-- Таблица с заголовками -->
    <div v-else class="accounts-table">
      <div class="table-header">
        <div class="header-cell header-label">
          Метка
          <el-tooltip
            content="Можно несколько; разделяйте точкой с запятой"
            placement="top"
          >
            <el-icon class="info-icon">
              <QuestionFilled />
            </el-icon>
          </el-tooltip>
        </div>
        <div class="header-cell header-type">Тип</div>
        <div class="header-cell header-login">Логин <span class="required">*</span></div>
        <div class="header-cell header-password">Пароль</div>
        <div class="header-cell header-action">
          <el-icon><Delete /></el-icon>
        </div>
      </div>

      <div class="accounts-grid">
        <AccountFormItem
          v-for="account in accountsStore.accounts"
          :key="account.id"
          :account="account"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ElButton, ElAlert, ElTooltip, ElIcon } from 'element-plus'
import { Plus, QuestionFilled, Delete } from '@element-plus/icons-vue'
import { useAccountsStore } from '@/stores/accounts'
import AccountFormItem from './AccountFormItem.vue'

const accountsStore = useAccountsStore()

function handleAdd(): void {
  accountsStore.add()
}
</script>

<style scoped>
.accounts-list {
  max-width: 900px; /* Уменьшили ширину для компактности */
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
  background: white;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
}

/* Таблица */
.accounts-table {
  background: white;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.table-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background-color: #f5f7fa;
  border: 1px solid #dcdfe6;
  border-bottom: 2px solid #e4e7ed;
  font-weight: 600;
  font-size: 12px;
  color: #606266;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.header-cell {
  display: flex;
  align-items: center;
  gap: 4px;
}

/* Ширина колонок (совпадает с AccountFormItem) */
.header-label {
  flex: 0 0 180px;
}

.header-type {
  flex: 0 0 120px;
}

.header-login {
  flex: 0 0 150px;
}

.header-password {
  flex: 0 0 150px;
}

.header-action {
  flex: 0 0 40px;
  justify-content: center;
  color: #909399;
}

.required {
  color: #f56c6c;
  margin-left: 2px;
}

.info-icon {
  cursor: help;
  color: #909399;
  font-size: 14px;
}

.accounts-grid {
  border-left: 1px solid #dcdfe6;
  border-right: 1px solid #dcdfe6;
  border-bottom: 1px solid #dcdfe6;
  border-bottom-left-radius: 4px;
  border-bottom-right-radius: 4px;
  overflow: hidden;
}

/* Адаптивность */
@media (max-width: 768px) {
  .accounts-list {
    max-width: 100%;
  }
  
  .table-header {
    display: none;
  }
  
  .accounts-table {
    background: transparent;
    box-shadow: none;
  }
  
  .accounts-grid {
    border: none;
  }
  
  .accounts-grid > * {
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    margin-bottom: 12px;
  }
}
</style>