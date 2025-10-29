<template>
  <div class="accounts-list">
    <!-- Заголовок с градиентом -->
    <transition name="slide-down" appear>
      <div class="header glass-effect">
        <div class="title-section">
          <h1 class="title">
            <span class="title-gradient">Управление учетными записями</span>
            <span class="title-emoji">✨</span>
          </h1>
          <p class="subtitle">Создавайте и управляйте доступами в одном месте</p>
        </div>
        <el-button
          type="primary"
          :icon="Plus"
          @click="handleAdd"
          class="add-button"
          aria-label="Добавить новую учетную запись"
        >
          <span class="button-text">Добавить запись</span>
        </el-button>
      </div>
    </transition>

    <!-- Подсказка с анимацией -->
    <transition name="slide-fade" appear>
      <div class="helper-section glass-effect" :style="{ transitionDelay: '0.2s' }">
        <div class="helper-icon">
          <el-icon :size="24" color="#667eea">
            <InfoFilled />
          </el-icon>
        </div>
        <div class="helper-content">
          <h3 class="helper-title">💡 Совет</h3>
          <p class="helper-text">
            Используйте метки для категоризации: разделяйте их точкой с запятой.
            Например: <code class="code-snippet">admin; production; важный</code>
          </p>
        </div>
      </div>
    </transition>

    <!-- Статистика -->
    <transition name="scale-fade" appear>
      <div class="stats-row" :style="{ transitionDelay: '0.3s' }">
        <div class="stat-card glass-effect">
          <div class="stat-value">{{ accountsStore.accounts.length }}</div>
          <div class="stat-label">Всего записей</div>
        </div>
        <div class="stat-card glass-effect">
          <div class="stat-value">{{ ldapCount }}</div>
          <div class="stat-label">LDAP</div>
        </div>
        <div class="stat-card glass-effect">
          <div class="stat-value">{{ localCount }}</div>
          <div class="stat-label">Локальные</div>
        </div>
      </div>
    </transition>

    <!-- Пустое состояние -->
    <transition name="bounce" appear>
      <div v-if="accountsStore.accounts.length === 0" class="empty-state glass-effect">
        <div class="empty-icon">🗂️</div>
        <h2>Нет учетных записей</h2>
        <p>Создайте первую запись, чтобы начать работу</p>
        <el-button type="primary" @click="handleAdd" round>
          Создать первую запись
        </el-button>
      </div>
    </transition>

    <!-- Таблица с анимированными строками -->
    <transition name="slide-up" appear>
      <div v-if="accountsStore.accounts.length > 0" class="accounts-table glass-effect" :style="{ transitionDelay: '0.4s' }">
        <div class="table-header">
          <div class="header-cell header-label">
            <span>Метка</span>
            <el-tooltip content="Разделяйте метки точкой с запятой">
              <el-icon class="info-icon"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="header-cell header-type">Тип</div>
          <div class="header-cell header-login">
            <span>Логин</span>
            <span class="required">*</span>
          </div>
          <div class="header-cell header-password">Пароль</div>
          <div class="header-cell header-action">
            <el-icon><Delete /></el-icon>
          </div>
        </div>

        <transition-group name="list" tag="div" class="accounts-grid">
          <AccountFormItem
            v-for="account in accountsStore.accounts"
            :key="account.id"
            :account="account"
          />
        </transition-group>
      </div>
    </transition>

    <!-- Floating Action Button для мобилки -->
    <transition name="scale">
      <button
        v-if="accountsStore.accounts.length > 0"
        @click="handleAdd"
        class="fab"
        aria-label="Добавить запись"
      >
        <el-icon :size="24"><Plus /></el-icon>
      </button>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ElButton, ElIcon, ElTooltip } from 'element-plus'
import { Plus, QuestionFilled, Delete, InfoFilled } from '@element-plus/icons-vue'
import { useAccountsStore } from '@/stores/accounts'
import AccountFormItem from './AccountFormItem.vue'

const accountsStore = useAccountsStore()

const ldapCount = computed(() => 
  accountsStore.accounts.filter(acc => acc.type === 'LDAP').length
)

const localCount = computed(() => 
  accountsStore.accounts.filter(acc => acc.type === 'LOCAL').length
)

function handleAdd(): void {
  accountsStore.add()
}
</script>

<style scoped>
.accounts-list {
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
  position: relative;
  z-index: 1;
}

/* Glass morphism эффект */
.glass-effect {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  box-shadow: 
    0 8px 32px rgba(31, 38, 135, 0.15),
    inset 0 0 0 1px rgba(255, 255, 255, 0.5);
}

/* Заголовок */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32px;
  margin-bottom: 24px;
  position: relative;
  overflow: hidden;
}

.header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  animation: gradient-shift 3s ease infinite;
}

@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.title {
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 12px;
}

.title-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.title-emoji {
  animation: sparkle 2s ease-in-out infinite;
}

@keyframes sparkle {
  0%, 100% { transform: scale(1) rotate(0deg); }
  50% { transform: scale(1.2) rotate(10deg); }
}

.subtitle {
  color: #606266;
  font-size: 14px;
  margin: 0;
}

/* Кнопка добавления */
.add-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  padding: 12px 24px;
  font-weight: 500;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.add-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(102, 126, 234, 0.4);
}

/* Helper section */
.helper-section {
  display: flex;
  gap: 16px;
  padding: 20px;
  margin-bottom: 24px;
  align-items: flex-start;
}

.helper-icon {
  flex-shrink: 0;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.helper-title {
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.helper-text {
  margin: 0;
  color: #606266;
  font-size: 14px;
  line-height: 1.5;
}

.code-snippet {
  background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
  padding: 2px 8px;
  border-radius: 6px;
  font-family: 'Monaco', monospace;
  font-size: 13px;
  color: #667eea;
  font-weight: 500;
}

/* Статистика */
.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  padding: 20px;
  text-align: center;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(31, 38, 135, 0.15);
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: 12px;
  color: #909399;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 4px;
}

/* Пустое состояние */
.empty-state {
  text-align: center;
  padding: 64px 24px;
  margin-bottom: 24px;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

/* Таблица */
.accounts-table {
  overflow: hidden;
  margin-bottom: 24px;
}

.table-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px;
  background: linear-gradient(135deg, #f5f7fa 0%, #f0f2f5 100%);
  border-bottom: 2px solid #e4e7ed;
  font-weight: 600;
  font-size: 12px;
  color: #606266;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.header-cell {
  display: flex;
  align-items: center;
  gap: 4px;
}

.header-label { flex: 0 0 180px; }
.header-type { flex: 0 0 120px; }
.header-login { flex: 0 0 150px; }
.header-password { flex: 0 0 150px; }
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
  transition: color 0.3s;
}

.info-icon:hover {
  color: #667eea;
}

/* FAB - Floating Action Button */
.fab {
  position: fixed;
  bottom: 32px;
  right: 32px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
  cursor: pointer;
  display: none;
  align-items: center;
  justify-content: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 100;
}

.fab:hover {
  transform: scale(1.1);
  box-shadow: 0 12px 32px rgba(102, 126, 234, 0.6);
}

.fab:active {
  transform: scale(0.95);
}

@media (max-width: 768px) {
  .fab {
    display: flex;
  }
  
  .add-button .button-text {
    display: none;
  }
  
  .stats-row {
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  
  .stat-card {
    padding: 12px;
  }
  
  .stat-value {
    font-size: 24px;
  }
}

/* Анимации появления */
.slide-down-enter-active,
.slide-fade-enter-active,
.scale-fade-enter-active,
.slide-up-enter-active,
.bounce-enter-active {
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.slide-down-enter-from {
  opacity: 0;
  transform: translateY(-30px);
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.scale-fade-enter-from {
  opacity: 0;
  transform: scale(0.9);
}

.slide-up-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.bounce-enter-from {
  opacity: 0;
  transform: scale(0.8);
}

/* Анимация списка */
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

.list-move {
  transition: transform 0.5s ease;
}

/* Scale анимация */
.scale-enter-active,
.scale-leave-active {
  transition: all 0.3s ease;
}

.scale-enter-from,
.scale-leave-to {
  transform: scale(0);
}
</style>