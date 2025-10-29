import type { Label } from '@/types/account'

/**
 * Парсит строку меток, разделенных ";", в массив объектов Label
 * 
 * Правила:
 * - Разделение по ";"
 * - Trim пробелов для каждой части
 * - Фильтрация пустых строк
 * - Удаление дубликатов
 * 
 * @param input - строка вида "метка1; метка2; метка3"
 * @returns массив [{text: "метка1"}, {text: "метка2"}, {text: "метка3"}]
 * 
 * @example
 * parseLabels("admin; user; admin; ") // [{text: "admin"}, {text: "user"}]
 */
export function parseLabels(input: string): Label[] {
  if (!input.trim()) {
    return []
  }

  const parts = input
    .split(';')
    .map(part => part.trim())
    .filter(part => part.length > 0)

  // Удаляем дубликаты
  const unique = Array.from(new Set(parts))

  return unique.map(text => ({ text }))
}

/**
 * Преобразует массив Label обратно в строку для отображения в input
 * 
 * @param labels - массив [{text: "метка1"}, {text: "метка2"}]
 * @returns строка "метка1; метка2"
 */
export function labelsToString(labels: Label[]): string {
  return labels.map(label => label.text).join('; ')
}