#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const TEMPLATE_DIR =
  process.env.NOVA_TEMPLATE_DIR || '/Users/dalong/Documents/HBuilderProjects/蒸汽默认模板'

const UI_SRC = path.join(ROOT_DIR, 'uni_modules', 'nova-ui')
const UI_DEST = path.join(TEMPLATE_DIR, 'uni_modules', 'nova-ui')

const DEMO_SRC = path.join(ROOT_DIR, 'playground', 'pages', 'nova-demo')
const DEMO_DEST = path.join(TEMPLATE_DIR, 'pages', 'nova-demo')

const isWatch = process.argv.includes('--watch')

const DEMO_PAGES = [
  { path: 'pages/nova-demo/index', title: 'Nova UI 组件总览' },
  { path: 'pages/nova-demo/basic', title: '基础组件 (10)' },
  { path: 'pages/nova-demo/form', title: '表单组件 (19)' },
  { path: 'pages/nova-demo/feedback', title: '反馈组件 (12)' },
  { path: 'pages/nova-demo/display', title: '展示组件 (21)' },
  { path: 'pages/nova-demo/navigation', title: '导航组件 (10)' },
  { path: 'pages/nova-demo/business', title: '业务组件 (9)' }
]

function syncDir(src, dest) {
  if (!fs.existsSync(src)) {
    return
  }
  fs.rmSync(dest, { recursive: true, force: true })
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.cpSync(src, dest, { recursive: true })
}

function ensurePagesRegistered() {
  const pagesJsonPath = path.join(TEMPLATE_DIR, 'pages.json')
  if (!fs.existsSync(pagesJsonPath)) {
    console.warn(`[nova-sync] pages.json not found at ${pagesJsonPath}`)
    return
  }
  const raw = fs.readFileSync(pagesJsonPath, 'utf8')
  const stripped = raw
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|\s)\/\/.*$/gm, '')
  let config
  try {
    config = JSON.parse(stripped)
  } catch (err) {
    console.warn('[nova-sync] Failed to parse pages.json, skipping route check:', err.message)
    return
  }

  config.pages = Array.isArray(config.pages) ? config.pages : []
  let changed = false
  for (const item of DEMO_PAGES) {
    const exists = config.pages.some((p) => p.path === item.path)
    if (!exists) {
      config.pages.push({
        path: item.path,
        style: {
          navigationBarTitleText: item.title
        }
      })
      changed = true
    }
  }
  if (changed) {
    fs.writeFileSync(pagesJsonPath, `${JSON.stringify(config, null, '\t')}\n`, 'utf8')
    console.log('[nova-sync] Updated pages.json routes for all 7 Nova UI demo pages')
  }
}

function runSync() {
  if (!fs.existsSync(TEMPLATE_DIR)) {
    console.error(`[nova-sync] Template project not found: ${TEMPLATE_DIR}`)
    process.exit(1)
  }
  const start = Date.now()
  syncDir(UI_SRC, UI_DEST)
  syncDir(DEMO_SRC, DEMO_DEST)
  ensurePagesRegistered()
  console.log(
    `[nova-sync] Synced nova-ui & 7 demo pages -> ${TEMPLATE_DIR} (${Date.now() - start}ms)`
  )
}

runSync()

if (isWatch) {
  let timer = null
  const schedule = (label, filename) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      console.log(`[nova-sync] Detected change (${label}: ${filename || ''}), resyncing...`)
      runSync()
    }, 150)
  }

  fs.watch(UI_SRC, { recursive: true }, (_event, filename) => schedule('nova-ui', filename))
  if (fs.existsSync(DEMO_SRC)) {
    fs.watch(DEMO_SRC, { recursive: true }, (_event, filename) => schedule('playground', filename))
  }
  console.log('[nova-sync] Watching uni_modules/nova-ui & playground for changes...')
}
