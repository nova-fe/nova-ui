#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const PKG_DIR = path.join(ROOT_DIR, 'uni_modules', 'nova-ui')

const FILES_TO_COPY = ['README.md', 'LICENSE']

for (const file of FILES_TO_COPY) {
  const src = path.join(ROOT_DIR, file)
  const dest = path.join(PKG_DIR, file)
  if (!fs.existsSync(src)) {
    console.error(`[prepare-npm] Missing required file: ${src}`)
    process.exit(1)
  }
  fs.copyFileSync(src, dest)
}

const pkgJsonPath = path.join(PKG_DIR, 'package.json')
const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'))

const rootPkgPath = path.join(ROOT_DIR, 'package.json')
const rootPkg = JSON.parse(fs.readFileSync(rootPkgPath, 'utf8'))
if (rootPkg.version !== pkg.version) {
  rootPkg.version = pkg.version
  fs.writeFileSync(rootPkgPath, `${JSON.stringify(rootPkg, null, 2)}\n`, 'utf8')
}

const componentsDir = path.join(PKG_DIR, 'components')
const componentCount = fs
  .readdirSync(componentsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name.startsWith('nv-')).length

console.log(
  `[prepare-npm] Prepared ${pkg.name}@${pkg.version} (${componentCount} components) in uni_modules/nova-ui`
)
