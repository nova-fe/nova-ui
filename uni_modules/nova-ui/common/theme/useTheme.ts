import { computed, inject, provide, type ComputedRef, type InjectionKey } from 'vue'
import {
  LIGHT_THEME_VARS,
  resolveThemeVars,
  type NvThemeMode,
  type NvThemeVars
} from './tokens'

export interface NvThemeContext {
  theme: ComputedRef<NvThemeMode>
  vars: ComputedRef<Record<string, string>>
  getToken: (name: string, fallback?: string) => string
}

export const NOVA_THEME_KEY: InjectionKey<NvThemeContext> = Symbol('nova-theme')

export function provideTheme(
  getTheme: () => NvThemeMode,
  getVars: () => NvThemeVars | undefined
): NvThemeContext {
  const theme = computed<NvThemeMode>(() => getTheme())
  const vars = computed<Record<string, string>>(() =>
    resolveThemeVars(theme.value, getVars())
  )
  const getToken = (name: string, fallback = ''): string => {
    const key = name.startsWith('--') ? name : `--nv-${name}`
    return vars.value[key] ?? LIGHT_THEME_VARS[key] ?? fallback
  }

  const ctx: NvThemeContext = { theme, vars, getToken }
  provide(NOVA_THEME_KEY, ctx)
  return ctx
}

const DEFAULT_THEME_CONTEXT: NvThemeContext = {
  theme: computed<NvThemeMode>(() => 'light'),
  vars: computed<Record<string, string>>(() => LIGHT_THEME_VARS),
  getToken: (name: string, fallback = ''): string => {
    const key = name.startsWith('--') ? name : `--nv-${name}`
    return LIGHT_THEME_VARS[key] ?? fallback
  }
}

export function useTheme(): NvThemeContext {
  return inject(NOVA_THEME_KEY, DEFAULT_THEME_CONTEXT)
}
