#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')

const rawName = process.argv[2]
if (!rawName) {
  console.error('Usage: npm run new -- <component-name> (e.g. npm run new -- switch)')
  process.exit(1)
}

const cleanName = rawName.replace(/^nv-/, '').toLowerCase()
const compDirName = `nv-${cleanName}`
const pascalName =
  'Nv' +
  cleanName
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')

const compDir = path.join(ROOT_DIR, 'uni_modules', 'nova-ui', 'components', compDirName)
const compFile = path.join(compDir, `${compDirName}.uvue`)

if (fs.existsSync(compFile)) {
  console.error(`[nova-new] Component already exists: ${compFile}`)
  process.exit(1)
}

fs.mkdirSync(compDir, { recursive: true })

const template = `<template>
  <view class="${compDirName}" :class="[customClass]" :style="rootStyle">
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { mergeStyle, type StyleInput } from '../../common/utils/style'

defineOptions({
  name: '${pascalName}',
  externalClasses: ['custom-class']
})

const props = withDefaults(
  defineProps<{
    customClass?: string
    customStyle?: StyleInput
  }>(),
  {
    customClass: '',
    customStyle: ''
  }
)

const rootStyle = computed(() => mergeStyle(props.customStyle))
</script>

<style lang="scss">
.${compDirName} {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}
</style>
`

fs.writeFileSync(compFile, template, 'utf8')
console.log(`[nova-new] Created ${compFile}`)
