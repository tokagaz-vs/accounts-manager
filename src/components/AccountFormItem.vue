<template>
  <div class="account-form-item" :class="{ 'is-saving': isSaving }">
    <!-- Индикатор сохранения -->
    <transition name="fade">
      <div v-if="isSaving" class="save-indicator">
        <el-icon class="spinning"><Loading /></el-icon>
      </div>
    </transition>

    <!-- Метка -->
    <div class="form-field field-label-col">
      <el-input
        v-model="localAccount.labelInput"
        placeholder="admin; user"
        :class="{ 'is-error': !!localErrors.labelInput, 'has-content': localAccount.labelInput }"
        @blur="handleLabelBlur"
        @focus="handleFocus('label')"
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
        class="type-select"
      >
        <el-option
          v-for="option in accountTypeOptions"
          :key="option.value"
          :label="option.label"
          :value="option.value"
        >
          <span class="option-content">
            <el-icon v-if="option.value === 'LDAP'"><Connection /></el-icon>
            <el-icon v-else><User /></el-icon>
            {{ option.label }}
          </span>
        </el-option>
      </el-select>
    </div>

    <!-- Логин -->
    <div class="form-field field-login-col">
      <el-input
        v-model="localAccount.login"
        placeholder="Логин"
        :class="{ 'is-error': !!localErrors.login, 'has-content': localAccount.login }"
        @blur="handleLoginBlur"
        @focus="handleFocus('login')"
        clearable
        maxlength="100"
        size="small"
      />
    </div>

    <!-- Пароль -->
    <div class="form-field field-password-col">
      <transition name="slide-fade" mode="out-in">
        <el-input
          v-if="localAccount.type === 'LOCAL'"
          :key="'password'"
          v-model="localAccount.password"
          type="password"
          placeholder="Пароль"
          :class="{ 'is-error': !!localErrors.password, 'has-content': localAccount.password }"
          @blur="handlePasswordBlur"
          @focus="handleFocus('password')"
          show-password
          clearable
          maxlength="100"
          size="small"
        />
        <span v-else :key="'dash'" class="password-disabled">
          <el-icon><Lock /></el-icon>
        </span>
      </transition>
    </div>

    <!-- Иконка удаления с анимацией -->
    <div class="form-field field-action-col">
      <el-button
        type="danger"
        size="small"
        circle
        @click="handleRemove"
        :icon="Delete"
        class="delete-button"
        :aria-label="`Удалить учетную запись ${localAccount.login || 'без имени'}`"
      />
    </div>

    <!-- Полоска фокуса -->
    <div class="focus-indicator" :class="focusedField"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ElInput, ElSelect, ElOption, ElButton, ElIcon, ElMessageBox, ElMessage } from 'element-plus'
import { Delete, Loading, Lock, Connection, User } from '@element-plus/icons-vue'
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
const isSaving = ref(false)
const focusedField = ref('')

watch(
  () => props.account,
  (newAccount) => {
    localAccount.value = { ...newAccount }
  },
  { deep: true }
)

function handleFocus(field: string): void {
  focusedField.value = field
}

async function saveWithAnimation(callback: () => void): Promise<void> {
  isSaving.value = true
  await new Promise(resolve => setTimeout(resolve, 300))
  callback()
  isSaving.value = false
  
  // Показываем уведомление об успешном сохранении
  ElMessage({
    message: 'Сохранено!',
    type: 'success',
    duration: 1000,
    offset: 100
  })
}

function handleLabelBlur(): void {
  focusedField.value = ''
  const error = validateLabelInput(localAccount.value.labelInput)
  
  if (error) {
    localErrors.value.labelInput = error
  } else {
    localErrors.value.labelInput = undefined
    saveWithAnimation(() => accountsStore.update(localAccount.value))
  }
}

function handleTypeChange(): void {
  if (localAccount.value.type === 'LDAP') {
    localAccount.value.password = null
    localErrors.value.password = undefined
  } else if (localAccount.value.type === 'LOCAL' && localAccount.value.password === null) {
    localAccount.value.password = ''
  }
  
  saveWithAnimation(() => accountsStore.update(localAccount.value))
}

function handleLoginBlur(): void {
  focusedField.value = ''
  const error = validateLogin(localAccount.value.login)
  
  if (error) {
    localErrors.value.login = error
  } else {
    localErrors.value.login = undefined
    saveWithAnimation(() => accountsStore.update(localAccount.value))
  }
}

function handlePasswordBlur(): void {
  focusedField.value = ''
  const error = validatePassword(localAccount.value.password, localAccount.value.type)
  
  if (error) {
    localErrors.value.password = error
  } else {
    localErrors.value.password = undefined
    saveWithAnimation(() => accountsStore.update(localAccount.value))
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
        type: 'warning',
        customClass: 'custom-message-box'
      }
    )
    accountsStore.remove(props.account.id)
    
    ElMessage({
      message: 'Запись удалена',
      type: 'info',
      duration: 1000
    })
  } catch {
    // Отменено
  }
}
</script>

<style scoped>
.account-form-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid #ebeef5;
  background-color: #ffffff;
  min-height: 56px;
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.account-form-item:hover {
  background-color: #fafbfc;
  transform: translateX(4px);
}

.account-form-item.is-saving {
  background: linear-gradient(90deg, #f0f9ff 0%, #ffffff 50%, #f0f9ff 100%);
  background-size: 200% 100%;
  animation: shimmer 1s ease infinite;
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.account-form-item:last-child {
  border-bottom: none;
}

/* Индикатор сохранения */
.save-indicator {
  position: absolute;
  right: 60px;
  top: 50%;
  transform: translateY(-50%);
  color: #667eea;
}

.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Полоска фокуса */
.focus-indicator {
  position: absolute;
  left: 0;
  top: 20%;
  bottom: 20%;
  width: 1px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transform: scaleY(0);
  transition: transform 0.3s ease;
}

.focus-indicator.label { transform: scaleY(1); }
.focus-indicator.login { transform: scaleY(1); }
.focus-indicator.password { transform: scaleY(1); }

.form-field {
  display: flex;
  align-items: center;
}

.field-label-col { flex: 0 0 180px; }
.field-type-col { flex: 0 0 120px; }
.field-login-col { flex: 0 0 150px; }
.field-password-col { flex: 0 0 150px; }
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
  gap: 4px;
}

/* Кнопка удаления */
.delete-button {
  transition: all 0.3s ease;
}

.delete-button:hover {
  transform: rotate(10deg) scale(1.1);
  box-shadow: 0 4px 12px rgba(245, 108, 108, 0.4);
}

/* Стили для select опций */
.option-content {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Input анимации */
:deep(.el-input__wrapper) {
  transition: all 0.3s ease;
}

:deep(.el-input.has-content .el-input__wrapper) {
  background: linear-gradient(135deg, #667eea08 0%, #764ba208 100%);
}

:deep(.el-input.is-error .el-input__wrapper) {
  animation: shake 0.5s ease;
  box-shadow: 0 0 0 1px #f56c6c inset;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  75% { transform: translateX(4px); }
}

/* Анимации переходов */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(-10px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(10px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Адаптивность */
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
  
  .focus-indicator {
    display: none;
  }
}
</style>

