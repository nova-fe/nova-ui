import type { InjectionKey, Ref } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { NvPickerConfirmEvent } from '../nv-picker/context'

export interface NvPickerGroupChildExposed {
  confirm: () => NvPickerConfirmEvent
  getSelectedPayload: () => NvPickerConfirmEvent
}

export interface NvPickerGroupProps {
  activeTab: Ref<number>
}

export const PICKER_GROUP_KEY: InjectionKey<
  ParentProvide<NvPickerGroupProps, NvPickerGroupChildExposed>
> = Symbol('nv-picker-group')
