import {
  computed,
  inject,
  markRaw,
  onBeforeUnmount,
  provide,
  reactive,
  type ComponentInternalInstance,
  type InjectionKey
} from 'vue'

export interface ParentProvide<T = Record<string, unknown>, C = Record<string, unknown>> {
  link: (child: ChildEntry<C>) => void
  unlink: (child: ChildEntry<C>) => void
  children: ChildEntry<C>[]
  props: T
}

export interface ChildEntry<C = Record<string, unknown>> {
  id: number
  exposed: C
}

let childSeed = 0

/**
 * 父组件侧：提供 provide/inject 联动容器，替代 VDOM 子节点遍历
 */
export function useChildren<T = Record<string, unknown>, C = Record<string, unknown>>(
  key: InjectionKey<ParentProvide<T, C>>,
  props: T,
  extra?: Record<string, unknown>
) {
  const children = reactive<ChildEntry<C>[]>([]) as ChildEntry<C>[]

  const link = (child: ChildEntry<C>) => {
    const exists = children.findIndex((item) => item.id === child.id)
    if (exists === -1) {
      children.push(child)
    }
  }

  const unlink = (child: ChildEntry<C>) => {
    const idx = children.findIndex((item) => item.id === child.id)
    if (idx !== -1) {
      children.splice(idx, 1)
    }
  }

  const context = {
    link,
    unlink,
    children,
    props,
    ...(extra ?? {})
  } as ParentProvide<T, C> & Record<string, unknown>

  provide(key, context)

  return {
    children,
    linkChildren: () => context
  }
}

/**
 * 子组件侧：自动注册到父组件容器并响应自身索引
 */
export function useParent<T = Record<string, unknown>, C = Record<string, unknown>>(
  key: InjectionKey<ParentProvide<T, C>>,
  exposed: C = {} as C
) {
  const parent = inject(key, null)
  const entry: ChildEntry<C> = {
    id: ++childSeed,
    exposed: (exposed && typeof exposed === 'object' ? markRaw(exposed as object) : exposed) as C
  }

  if (parent) {
    parent.link(entry)
    onBeforeUnmount(() => {
      parent.unlink(entry)
    })
  }

  const index = computed(() => {
    if (!parent) {
      return -1
    }
    return parent.children.findIndex((item) => item.id === entry.id)
  })

  return {
    parent,
    index
  }
}

export type RelationInstance = ComponentInternalInstance | null
