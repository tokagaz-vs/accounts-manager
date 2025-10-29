# 🔐 Управление учетными записями

> Современное SPA-приложение для управления учетными записями с валидацией, персистентностью и анимациями

[![Vue 3](https://img.shields.io/badge/Vue-3.4-4FC08D?style=flat&logo=vue.js)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Pinia](https://img.shields.io/badge/Pinia-2.1-yellow?style=flat)](https://pinia.vuejs.org/)
[![Element Plus](https://img.shields.io/badge/Element_Plus-2.6-409EFF?style=flat)](https://element-plus.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat&logo=vite)](https://vitejs.dev/)

---

## 📋 Описание

Тестовое задание на позицию **Vue Frontend Developer** — полнофункциональная форма управления учетными записями с:

- ✅ Валидацией на уровне полей (blur/change)
- ✅ Поддержкой двух типов записей: LDAP и Локальная
- ✅ Парсингом меток через точку с запятой
- ✅ Персистентностью в localStorage с версионированием
- ✅ Современным дизайном с анимациями и градиентами
- ✅ Полной типизацией на TypeScript без `any`
- ✅ Unit-тестами (21 тест)

---

## 🎨 Особенности UI/UX

- 🌈 **Анимированный градиентный фон** с плавающими кругами
- 🪟 **Glass morphism эффект** на всех карточках
- ✨ **Плавные анимации** появления элементов
- 📊 **Живая статистика** по типам записей
- 💾 **Уведомления** при сохранении/удалении
- 🎯 **Микроанимации** при взаимодействии (hover, focus, shake)
- 📱 **Адаптивный дизайн** с FAB-кнопкой на мобилке
- ♿ **Доступность**: ARIA-атрибуты, keyboard navigation, labels

---

## 🚀 Быстрый старт

### Требования

- **Node.js**: 18+ LTS (рекомендуется 20.x)
- **npm** / **yarn** / **pnpm**

### Установка

```bash
# 1. Клонировать репозиторий
git clone <repository-url>
cd accounts-manager

# 2. Установить зависимости
npm install

# 3. Запустить dev-сервер
npm run dev
# Откроется http://localhost:5173

# 4. Собрать для production
npm run build

# 5. Превью production-сборки
npm run preview

# 6. Запустить тесты
npm run test