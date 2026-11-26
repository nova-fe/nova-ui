import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'

export type NvDropdownDirection = 'down' | 'up'

export interface NvDropdownOption {
  text: string
  value: Numeric
  icon?: string
  disabled?: boolean
}

export interface NvDropdownMenuState {
  activeColor: string
  direction: NvDropdownDirection
  zIndex: number
  duration: number
  overlay: boolean
  closeOnClickOverlay: boolean
  barTop: number
  barBottom: number
  onItemOpen: (itemId: number) => void
}

export interface NvDropdownItemExposed {
  uid: number
  getDisplayTitle: () => string
  getDisabled: () => boolean
  getTitleClass: () => string
  getShowPopup: () => boolean
  toggle: (show?: boolean) => void
  close: () => void
}

export const DROPDOWN_MENU_KEY: InjectionKey<
  ParentProvide<NvDropdownMenuState, NvDropdownItemExposed>
> = Symbol('nv-dropdown-menu')
