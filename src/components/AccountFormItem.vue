<template>
  <div class="account-form-item">
    <!-- Метка -->
    <div class="form-field field-label-col">
      <el-input
        v-model="localAccount.labelInput"
        placeholder="admin; user"
        :class="{ 'is-error': !!localErrors.labelInput }"
        @blur="handleLabelBlur"
        clearable
        maxlength="50"
        size="small"
      />
    </div>

    <!-- Тип записи -->
    <div class="form-field field-type-col">
      <el-select
        v-model="localAccount.type"
        placeholder="Тип"
        @change="handleTypeChange"
        size="small"
      >
        <el-option
          v-for="option in accountTypeOptions"
          :key="option.value"
          :label="option.label"
          :value="option.value"
        />
      </el-select>
    </div>

    <!-- Логин -->
    <div class="form-field field-login-col">
      <el-input
        v-model="localAccount.login"
        placeholder="Логин"
        :class="{ 'is-error': !!localErrors.login }"
        @blur="handleLoginBlur"
        clearable
        maxlength="100"
        size="small"
      />
    </div>

    <!-- Пароль -->
    <div class="form-field field-password-col">
      <el-input
        v-if="localAccount.type === 'LOCAL'"
        v-model="localAccount.password"
        type="password"
        placeholder="Пароль"
        :class="{ 'is-error': !!localErrors.password }"
        @blur="handlePasswordBlur"
        show-password
        clearable
        maxlength="100"
        size="small"
      />
      <span v-else class="password-disabled">—</span>
    </div>

    <!-- Иконка удаления -->
    <div class="form-field field-action-col">
      <el-button
        type="danger"
        size="small"
        circle
        @click="handleRemove"
        :icon="Delete"
        :aria-label="`Удалить учетную запись ${localAccount.login || 'без имени'}`"
      />
    </div>

    <!-- Всплывающие ошибки (tooltip) -->
    <el-tooltip
      v-if="localErrors.labelInput"
      :content="localErrors.labelInput"
      placement="top"
      :visible="!!localErrors.labelInput"
      :show-after="0"
      effect="dark"
      :offset="8"
    >
      <span class="error-trigger error-label"></span>
    </el-tooltip>

    <el-tooltip
      v-if="localErrors.login"
      :content="localErrors.login"
      placement="top"
      :visible="!!localErrors.login"
      :show-after="0"
      effect="dark"
      :offset="8"
    >
      <span class="error-trigger error-login"></span>
    </el-tooltip>

    <el-tooltip
      v-if="localErrors.password"
      :content="localErrors.password"
      placement="top"
      :visible="!!localErrors.password"
      :show-after="0"
      effect="dark"
      :offset="8"
    >
      <span class="error-trigger error-password"></span>
    </el-tooltip>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ElInput, ElSelect, ElOption, ElButton, ElTooltip, ElMessageBox } from 'element-plus'
import { Delete } from '@element-plus/icons-vue'
import type { Account, AccountErrors } from '@/types/account'
import { ACCOUNT_TYPE_OPTIONS } from '@/types/account'
import { validateLabelInput, validateLogin, validatePassword } from '@/utils/validation'
import { useAccountsStore } from '@/stores/accounts'

const props = defineProps<{
  account: Account
}>()

const accountsStore = useAccountsStore()
const accountTypeOptions = ACCOUNT_TYPE_OPTIONS

const localAccount = ref<Account>({ ...props.account })
const localErrors = ref<AccountErrors>({})

watch(
  () => props.account,
  (newAccount) => {
    localAccount.value = { ...newAccount }
  },
  { deep: true }
)

function handleLabelBlur(): void {
  const error = validateLabelInput(localAccount.value.labelInput)
  
  if (error) {
    localErrors.value.labelInput = error
  } else {
    localErrors.value.labelInput = undefined
    accountsStore.update(localAccount.value)
  }
}

function handleTypeChange(): void {
  if (localAccount.value.type === 'LDAP') {
    localAccount.value.password = null
    localErrors.value.password = undefined
  } else if (localAccount.value.type === 'LOCAL' && localAccount.value.password === null) {
    localAccount.value.password = ''
  }
  
  accountsStore.update(localAccount.value)
}

function handleLoginBlur(): void {
  const error = validateLogin(localAccount.value.login)
  
  if (error) {
    localErrors.value.login = error
  } else {
    localErrors.value.login = undefined
    accountsStore.update(localAccount.value)
  }
}

function handlePasswordBlur(): void {
  const error = validatePassword(localAccount.value.password, localAccount.value.type)
  
  if (error) {
    localErrors.value.password = error
  } else {
    localErrors.value.password = undefined
    accountsStore.update(localAccount.value)
  }
}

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
    // Пользователь отменил
  }
}
</script>

<style scoped>
.account-form-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid #dcdfe6;
  border-top: none;
  background-color: #ffffff;
  min-height: 48px;
  position: relative;
}

.account-form-item:last-child {
  border-bottom-left-radius: 4px;
  border-bottom-right-radius: 4px;
}

.account-form-item:hover {
  background-color: #fafafa;
}

.form-field {
  display: flex;
  align-items: center;
}

/* Фиксированная ширина колонок для компактности */
.field-label-col {
  flex: 0 0 180px;
  min-width: 0;
}

.field-type-col {
  flex: 0 0 120px;
  min-width: 0;
}

.field-login-col {
  flex: 0 0 150px;
  min-width: 0;
}

.field-password-col {
  flex: 0 0 150px;
  min-width: 0;
}

.field-action-col {
  flex: 0 0 40px;
  justify-content: center;
}

.password-disabled {
  color: #c0c4cc;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  width: 100%;
}

/* Красная рамка для невалидных полей */
:deep(.el-input.is-error .el-input__wrapper) {
  box-shadow: 0 0 0 1px #f56c6c inset;
}

/* Круглая кнопка удаления */
:deep(.el-button.is-circle) {
  width: 32px;
  height: 32px;
}

/* Триггеры для tooltip с ошибками */
.error-trigger {
  position: absolute;
  width: 1px;
  height: 1px;
  pointer-events: none;
}

.error-trigger.error-label {
  left: 100px;
  top: 24px;
}

.error-trigger.error-login {
  left: 400px;
  top: 24px;
}

.error-trigger.error-password {
  left: 550px;
  top: 24px;
}

/* Адаптивность - вертикальный вид на мобилке */
@media (max-width: 768px) {
  .account-form-item {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    padding: 16px;
  }
  
  .form-field {
    flex: 1 1 auto !important;
    width: 100%;
  }
  
  .field-action-col {
    margin-top: 8px;
  }
  
  .error-trigger {
    display: none;
  }
}
</style>