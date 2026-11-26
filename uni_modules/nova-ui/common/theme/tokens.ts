export type NvThemeMode = 'light' | 'dark'

export type NvThemeVars = Record<string, string | number>

/**
 * 扁平化 Token（所有值均为最终解析值，不含嵌套 var()，兼容 App 蒸汽模式与双端小程序）
 */
export const LIGHT_THEME_VARS: Record<string, string> = {
  '--nv-primary-color': '#1989fa',
  '--nv-success-color': '#07c160',
  '--nv-danger-color': '#ee0a24',
  '--nv-warning-color': '#ff976a',
  '--nv-white': '#ffffff',
  '--nv-black': '#000000',
  '--nv-text-color': '#323233',
  '--nv-text-color-2': '#969799',
  '--nv-text-color-3': '#c8c9cc',
  '--nv-active-color': '#f2f3f5',
  '--nv-background': '#f7f8fa',
  '--nv-background-2': '#ffffff',
  '--nv-background-3': '#ffffff',
  '--nv-border-color': '#ebedf0',
  '--nv-overlay-background': 'rgba(0, 0, 0, 0.7)',
  '--nv-toast-background': 'rgba(0, 0, 0, 0.72)',
  '--nv-toast-text-color': '#ffffff',
  '--nv-dialog-background': '#ffffff',
  '--nv-popup-background': '#ffffff',
  '--nv-button-default-background': '#ffffff',
  '--nv-button-default-border-color': '#ebedf0',
  '--nv-button-default-color': '#323233',
  '--nv-cell-background': '#ffffff',
  '--nv-cell-text-color': '#323233',
  '--nv-cell-value-color': '#969799',
  '--nv-cell-label-color': '#969799',
  '--nv-cell-border-color': '#ebedf0',
  '--nv-divider-text-color': '#969799',
  '--nv-divider-border-color': '#ebedf0',
  '--nv-radius-sm': '2px',
  '--nv-radius-md': '4px',
  '--nv-radius-lg': '8px',
  '--nv-radius-max': '999px'
}

export const DARK_THEME_VARS: Record<string, string> = {
  '--nv-primary-color': '#1989fa',
  '--nv-success-color': '#07c160',
  '--nv-danger-color': '#ee0a24',
  '--nv-warning-color': '#ff976a',
  '--nv-white': '#ffffff',
  '--nv-black': '#000000',
  '--nv-text-color': '#f5f5f5',
  '--nv-text-color-2': '#707070',
  '--nv-text-color-3': '#4d4d4d',
  '--nv-active-color': '#3a3a3c',
  '--nv-background': '#000000',
  '--nv-background-2': '#1c1c1e',
  '--nv-background-3': '#2c2c2e',
  '--nv-border-color': '#3a3a3c',
  '--nv-overlay-background': 'rgba(0, 0, 0, 0.75)',
  '--nv-toast-background': 'rgba(40, 40, 42, 0.92)',
  '--nv-toast-text-color': '#f5f5f5',
  '--nv-dialog-background': '#1c1c1e',
  '--nv-popup-background': '#1c1c1e',
  '--nv-button-default-background': '#1c1c1e',
  '--nv-button-default-border-color': '#3a3a3c',
  '--nv-button-default-color': '#f5f5f5',
  '--nv-cell-background': '#1c1c1e',
  '--nv-cell-text-color': '#f5f5f5',
  '--nv-cell-value-color': '#8e8e93',
  '--nv-cell-label-color': '#8e8e93',
  '--nv-cell-border-color': '#3a3a3c',
  '--nv-divider-text-color': '#8e8e93',
  '--nv-divider-border-color': '#3a3a3c',
  '--nv-radius-sm': '2px',
  '--nv-radius-md': '4px',
  '--nv-radius-lg': '8px',
  '--nv-radius-max': '999px'
}

export function normalizeVarName(key: string): string {
  if (key.startsWith('--')) {
    return key
  }
  const kebab = key.replace(/([A-Z])/g, '-$1').toLowerCase()
  return kebab.startsWith('nv-') ? `--${kebab}` : `--nv-${kebab}`
}

export function resolveThemeVars(
  theme: NvThemeMode = 'light',
  customVars?: NvThemeVars
): Record<string, string> {
  const base = theme === 'dark' ? DARK_THEME_VARS : LIGHT_THEME_VARS
  const merged: Record<string, string> = { ...base }
  if (customVars) {
    Object.keys(customVars).forEach((key) => {
      const value = customVars[key]
      if (value !== undefined && value !== null) {
        merged[normalizeVarName(key)] = String(value)
      }
    })
  }
  return merged
}

export function serializeThemeVars(vars: Record<string, string>): string {
  return Object.keys(vars)
    .map((key) => `${key}:${vars[key]}`)
    .join(';')
}
