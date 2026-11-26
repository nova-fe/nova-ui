export type NvFieldValidateTrigger = 'onBlur' | 'onChange' | 'onSubmit'

export interface NvFieldRule {
  required?: boolean
  message?: string | ((value: unknown, rule: NvFieldRule) => string)
  pattern?: RegExp
  validator?: (value: unknown, rule: NvFieldRule) => boolean | string | Promise<boolean | string>
  formatter?: (value: unknown, rule: NvFieldRule) => unknown
  trigger?: NvFieldValidateTrigger | NvFieldValidateTrigger[]
}

export interface NvFieldValidateError {
  name: string
  message: string
}

function isEmptyValue(value: unknown): boolean {
  if (value === undefined || value === null) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  return false
}

function resolveMessage(value: unknown, rule: NvFieldRule): string {
  if (typeof rule.message === 'function') {
    return rule.message(value, rule)
  }
  return rule.message ?? ''
}

export async function runFieldRules(
  value: unknown,
  rules: NvFieldRule[] = []
): Promise<string> {
  for (let i = 0; i < rules.length; i += 1) {
    const rule = rules[i]
    const targetVal = rule.formatter ? rule.formatter(value, rule) : value

    if (rule.required && isEmptyValue(targetVal)) {
      return resolveMessage(targetVal, rule) || '此项为必填项'
    }

    if (rule.pattern && !isEmptyValue(targetVal)) {
      if (!rule.pattern.test(String(targetVal))) {
        return resolveMessage(targetVal, rule) || '格式不正确'
      }
    }

    if (rule.validator) {
      const result = await rule.validator(targetVal, rule)
      if (result === false) {
        return resolveMessage(targetVal, rule) || '校验未通过'
      }
      if (typeof result === 'string' && result.length > 0) {
        return result
      }
    }
  }
  return ''
}
