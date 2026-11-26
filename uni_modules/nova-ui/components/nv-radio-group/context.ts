import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'

export type NvRadioShape = 'round' | 'square' | 'dot'
export type NvRadioGroupDirection = 'vertical' | 'horizontal'

export interface NvRadioGroupProps {
  modelValue: unknown
  disabled: boolean
  direction: NvRadioGroupDirection
  iconSize: Numeric
  checkedColor: string
  shape: NvRadioShape
}

export interface NvRadioGroupProvide extends ParentProvide<NvRadioGroupProps> {
  updateValue: (value: unknown) => void
}

export const RADIO_GROUP_KEY: InjectionKey<NvRadioGroupProvide> = Symbol('nv-radio-group')
