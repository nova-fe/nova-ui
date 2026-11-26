import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'
import type { NvFieldRule, NvFieldValidateError } from '../../common/utils/validator'

export type NvFormAlign = 'left' | 'center' | 'right'
export type NvFormLabelAlign = 'left' | 'center' | 'right' | 'top'

export interface NvFormProps {
  labelWidth?: Numeric
  labelAlign?: NvFormLabelAlign
  inputAlign?: NvFormAlign
  errorMessageAlign?: NvFormAlign
  colon?: boolean
  disabled?: boolean
  readonly?: boolean
  showError?: boolean
  showErrorMessage?: boolean
  validateFirst?: boolean
}

export interface NvFieldExposed {
  name: () => string
  getValue: () => unknown
  validate: (rules?: NvFieldRule[]) => Promise<NvFieldValidateError | null>
  resetValidation: () => void
}

export const FORM_KEY: InjectionKey<ParentProvide<NvFormProps, NvFieldExposed>> = Symbol('nv-form')
