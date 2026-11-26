export type Mod = string | Record<string, unknown>
export type Mods = Mod | Mod[]

function genBem(name: string, mods?: Mods): string[] {
  if (!mods) {
    return []
  }
  if (typeof mods === 'string') {
    return mods ? [`${name}--${mods}`] : []
  }
  if (Array.isArray(mods)) {
    return mods.reduce<string[]>((acc, item) => {
      return acc.concat(genBem(name, item))
    }, [])
  }
  return Object.keys(mods).reduce<string[]>((acc, key) => {
    if (mods[key]) {
      acc.push(`${name}--${key}`)
    }
    return acc
  }, [])
}

/**
 * 扁平 BEM 单类生成器，完全契合 uni-app x 单类选择器约束（无后代/组合选择器）
 */
export function createBem(block: string) {
  return (el?: Mods, mods?: Mods): string[] => {
    let element = ''
    let modifiers = mods

    if (typeof el === 'string' && el.length > 0) {
      element = el
    } else if (el && typeof el !== 'string') {
      modifiers = el
    }

    const base = element ? `${block}__${element}` : block
    return [base, ...genBem(base, modifiers)]
  }
}
