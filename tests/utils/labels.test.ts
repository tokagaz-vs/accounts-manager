import { describe, it, expect } from 'vitest'
import { parseLabels, labelsToString } from '@/utils/labels'

describe('parseLabels', () => {
  it('должен парсить одну метку', () => {
    const result = parseLabels('admin')
    expect(result).toEqual([{ text: 'admin' }])
  })

  it('должен парсить несколько меток, разделенных точкой с запятой', () => {
    const result = parseLabels('admin; user; guest')
    expect(result).toEqual([
      { text: 'admin' },
      { text: 'user' },
      { text: 'guest' }
    ])
  })

  it('должен удалять пробелы по краям (trim)', () => {
    const result = parseLabels('  admin  ;  user  ')
    expect(result).toEqual([
      { text: 'admin' },
      { text: 'user' }
    ])
  })

  it('должен игнорировать пустые части', () => {
    const result = parseLabels('admin;;user;  ;guest')
    expect(result).toEqual([
      { text: 'admin' },
      { text: 'user' },
      { text: 'guest' }
    ])
  })

  it('должен удалять дубликаты', () => {
    const result = parseLabels('admin; user; admin; user')
    expect(result).toEqual([
      { text: 'admin' },
      { text: 'user' }
    ])
  })

  it('должен возвращать пустой массив для пустой строки', () => {
    expect(parseLabels('')).toEqual([])
    expect(parseLabels('   ')).toEqual([])
    expect(parseLabels(';;')).toEqual([])
  })
})

describe('labelsToString', () => {
  it('должен преобразовывать массив меток в строку', () => {
    const labels = [
      { text: 'admin' },
      { text: 'user' }
    ]
    expect(labelsToString(labels)).toBe('admin; user')
  })

  it('должен возвращать пустую строку для пустого массива', () => {
    expect(labelsToString([])).toBe('')
  })
})