import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'

export type NvCheckboxShape = 'round' | 'square'
export type NvCheckboxGroupDirection = 'vertical' | 'horizontal'

export interface NvCheckboxGroupProps {
  modelValue: unknown[]
  disabled: boolean
  max: number
  direction: NvCheckboxGroupDirection
  iconSize: Numeric
  checkedColor: string
  shape: NvCheckboxShape
}

export interface NvCheckboxExposed {
  name: () => unknown
  disabled: () => boolean
  toggle: (checked?: boolean) => void
}

export interface NvCheckboxGroupProvide
  extends ParentProvide<NvCheckboxGroupProps, NvCheckboxExposed> {
  updateValue: (value: unknown[]) => void
}

export const CHECKBOX_GROUP_KEY: InjectionKey<NvCheckboxGroupProvide> = Symbol('nv-checkbox-group')
