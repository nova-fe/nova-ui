let seed = 0

export function useId(prefix = 'nv'): string {
  seed += 1
  return `${prefix}-${seed}`
}
