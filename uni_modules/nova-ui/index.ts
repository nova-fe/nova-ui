export {
  LIGHT_THEME_VARS,
  DARK_THEME_VARS,
  resolveThemeVars,
  serializeThemeVars,
  normalizeVarName
} from './common/theme/tokens'
export type { NvThemeMode, NvThemeVars } from './common/theme/tokens'

export { NOVA_THEME_KEY, provideTheme, useTheme } from './common/theme/useTheme'
export type { NvThemeContext } from './common/theme/useTheme'

export { addUnit, formatStyle, mergeStyle, isDef, isNumeric } from './common/utils/style'
export type { Numeric, StyleInput } from './common/utils/style'

export { createBem } from './common/utils/bem'
export type { Mod, Mods } from './common/utils/bem'

export {
  getCurrentPageKey,
  isAppPlatform,
  isWebPlatform,
  isMpPlatform
} from './common/utils/platform'

export { runFieldRules } from './common/utils/validator'
export type {
  NvFieldRule,
  NvFieldValidateError,
  NvFieldValidateTrigger
} from './common/utils/validator'

export { solarToLunar } from './common/utils/lunar'
export type { NvLunarInfo } from './common/utils/lunar'

export { DEFAULT_AREA_LIST } from './common/data/area'
export type { NvAreaList } from './common/data/area'

export { useChildren, useParent } from './common/composables/useRelation'
export type { ParentProvide, ChildEntry } from './common/composables/useRelation'

export { useRect } from './common/composables/useRect'
export type { NvRect } from './common/composables/useRect'

export { useTouch } from './common/composables/useTouch'
export type { TouchDirection } from './common/composables/useTouch'

export { useSafeArea } from './common/composables/useSafeArea'
export type { NvSafeAreaInsets } from './common/composables/useSafeArea'

export { useId } from './common/composables/useId'

export { registerIcons, resolveIconGlyph, isImageIcon } from './common/icons/glyphs'

export {
  registerPortal,
  unregisterPortal,
  showToast,
  showLoadingToast,
  showSuccessToast,
  showFailToast,
  closeToast,
  showDialog,
  showConfirmDialog,
  closeDialog,
  showNotify,
  closeNotify,
  showImagePreview,
  closeImagePreview
} from './common/portal/registry'
export type {
  NvToastType,
  NvToastPosition,
  NvToastOptions,
  NvDialogTheme,
  NvDialogAction,
  NvDialogOptions,
  NvNotifyType,
  NvNotifyPosition,
  NvNotifyOptions,
  NvImagePreviewOptions,
  NvPortalController
} from './common/portal/registry'
