<template>
  <div class="account-form-item">
    <!-- Метка (необязательное поле) -->
    <div class="form-field">
      <label :for="`label-${account.id}`" class="field-label">
        Метка
        <el-tooltip
          content="Можно несколько; разделяйте точкой с запятой ; . До 50 символов суммарно."
          placement="top"
        >
          <el-icon class="info-icon">
            <QuestionFilled />
          </el-icon>
        </el-tooltip>
      </label>
      <el-input
        :id="`label-${account.id}`"
        v-model="localAccount.labelInput"
        placeholder="например: admin; пользователь"
        :class="{ 'is-error': !!localErrors.labelInput }"
        @blur="handleLabelBlur"
        clearable
        maxlength="50"
        show-word-limit
      />
      <span v-if="localErrors.labelInput" class="error-message">
        {{ localErrors.labelInput }}
      </span>
    </div>

    <!-- Тип записи -->
    <div class="form-field">
      <label :for="`type-${account.id}`" class="field-label required">
        Тип записи
      </label>
      <el-select
        :id="`type-${account.id}`"
        v-model="localAccount.type"
        placeholder="Выберите тип"
        @change="handleTypeChange"
      >
        <el-option
          v-for="option in accountTypeOptions"
          :key="option.value"
          :label="option.label"
          :value="option.value"
        />
      </el-select>
    </div>

    <!-- Логин (обязательное поле) -->
    <div class="form-field">
      <label :for="`login-${account.id}`" class="field-label required">
        Логин
      </label>
      <el-input
        :id="`login-${account.id}`"
        v-model="localAccount.login"
        placeholder="Введите логин"
        :class="{ 'is-error': !!localErrors.login }"
        @blur="handleLoginBlur"
        clearable
        maxlength="100"
        show-word-limit
      />
      <span v-if="localErrors.login" class="error-message">
        {{ localErrors.login }}
      </span>
    </div>

    <!-- Пароль (обязательно для LOCAL, скрыто для LDAP) -->
    <div v-if="localAccount.type === 'LOCAL'" class="form-field">
      <label :for="`password-${account.id}`" class="field-label required">
        Пароль
      </label>
      <el-input
        :id="`password-${account.id}`"
        v-model="localAccount.password"
        type="password"
        placeholder="Введите пароль"
        :class="{ 'is-error': !!localErrors.password }"
        @blur="handlePasswordBlur"
        show-password
        clearable
        maxlength="100"
        show-word-limit
      />
      <span v-if="localErrors.password" class="error-message">
        {{ localErrors.password }}
      </span>
    </div>

    <!-- Кнопка удаления -->
    <div class="form-actions">
      <el-button
        type="danger"
        size="small"
        @click="handleRemove"
        :aria-label="`Удалить учетную запись ${localAccount.login || 'без имени'}`"
      >
        Удалить
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ElInput, ElSelect, ElOption, ElButton, ElTooltip, ElIcon, ElMessageBox } from 'element-plus'
import { QuestionFilled } from '@element-plus/icons-vue'
import type { Account, AccountErrors } from '@/types/account'
import { ACCOUNT_TYPE_OPTIONS } from '@/types/account'
import { validateLabelInput, validateLogin, validatePassword } from '@/utils/validation'
import { useAccountsStore } from '@/stores/accounts'

const props = defineProps<{
  account: Account
}>()

const accountsStore = useAccountsStore()
const accountTypeOptions = ACCOUNT_TYPE_OPTIONS

// Локальное состояние для редактирования
const localAccount = ref<Account>({ ...props.account })
const localErrors = ref<AccountErrors>({})

// Синхронизация с props при внешних изменениях
watch(
  () => props.account,
  (newAccount) => {
    localAccount.value = { ...newAccount }
  },
  { deep: true }
)

/**
 * Обработка blur на поле "Метка"
 * Валидация + сохранение в store
 */
function handleLabelBlur(): void {
  const error = validateLabelInput(localAccount.value.labelInput)
  
  if (error) {
    localErrors.value.labelInput = error
  } else {
    localErrors.value.labelInput = undefined
    // Сохраняем в store (labels будут преобразованы из labelInput)
    accountsStore.update(localAccount.value)
  }
}

/**
 * Обработка изменения типа записи
 * При выборе LDAP — сбрасываем пароль и ошибки
 */
function handleTypeChange(): void {
  if (localAccount.value.type === 'LDAP') {
    localAccount.value.password = null
    localErrors.value.password = undefined
  } else if (localAccount.value.type === 'LOCAL' && localAccount.value.password === null) {
    localAccount.value.password = ''
  }
  
  // Сохраняем сразу при изменении типа
  accountsStore.update(localAccount.value)
}

/**
 * Обработка blur на поле "Логин"
 */
function handleLoginBlur(): void {
  const error = validateLogin(localAccount.value.login)
  
  if (error) {
    localErrors.value.login = error
  } else {
    localErrors.value.login = undefined
    accountsStore.update(localAccount.value)
  }
}

/**
 * Обработка blur на поле "Пароль"
 */
function handlePasswordBlur(): void {
  const error = validatePassword(localAccount.value.password, localAccount.value.type)
  
  if (error) {
    localErrors.value.password = error
  } else {
    localErrors.value.password = undefined
    accountsStore.update(localAccount.value)
  }
}

/**
 * Удаление учетной записи с подтверждением
 */
async function handleRemove(): Promise<void> {
  try {
    await ElMessageBox.confirm(
      'Вы уверены, что хотите удалить эту учетную запись?',
      'Подтверждение удаления',
      {
        confirmButtonText: 'Удалить',
        cancelButtonText: 'Отмена',
        type: 'warning'
      }
    )
    accountsStore.remove(props.account.id)
  } catch {
    // Пользователь отменил удаление
  }
}
</script>

<style scoped>
.account-form-item {
  padding: 20px;
  margin-bottom: 16px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background-color: #ffffff;
}

.form-field {
  margin-bottom: 16px;
}

.field-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #606266;
  margin-bottom: 8px;
  font-weight: 500;
}

.field-label.required::after {
  content: '*';
  color: #f56c6c;
  margin-left: 4px;
}

.info-icon {
  cursor: help;
  color: #909399;
  font-size: 16px;
}

.error-message {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  color: #f56c6c;
}

.form-actions {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

/* Красная рамка для невалидных полей */
:deep(.el-input.is-error .el-input__wrapper) {
  box-shadow: 0 0 0 1px #f56c6c inset;
}

:deep(.el-input.is-error .el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #f56c6c inset;
}

:deep(.el-input.is-error .el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px #f56c6c inset;
}
</style>