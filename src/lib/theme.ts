import { ref } from 'vue'

export type ColorMode = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const mediaQuery =
  typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null

export const colorMode = ref<ColorMode>('light')

function readStoredMode(): ColorMode | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function systemMode(): ColorMode {
  return mediaQuery?.matches ? 'dark' : 'light'
}

function applyMode(mode: ColorMode) {
  const root = document.documentElement
  root.classList.toggle('dark', mode === 'dark')
  root.classList.toggle('light', mode === 'light')
  root.style.colorScheme = mode
  colorMode.value = mode
}

/**
 * 初始配色：优先使用用户手动选择的主题；没有手动选择时跟随设备
 * prefers-color-scheme，并在系统深浅色切换时实时更新。
 */
export function initTheme() {
  applyMode(readStoredMode() ?? systemMode())

  mediaQuery?.addEventListener('change', (event) => {
    if (!readStoredMode()) applyMode(event.matches ? 'dark' : 'light')
  })

  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return
    applyMode(readStoredMode() ?? systemMode())
  })
}

export function toggleTheme() {
  const next: ColorMode = colorMode.value === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    /* 隐私模式下忽略存储失败 */
  }
  applyMode(next)
}
