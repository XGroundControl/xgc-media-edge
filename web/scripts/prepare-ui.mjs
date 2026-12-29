import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { lstat, mkdir, mkdtemp, readFile, rename, rm } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const lock = JSON.parse(await readFile(resolve(root, 'package-lock.json'), 'utf8'))
const target = resolve(root, 'ui-tarballs')
await mkdir(target, { recursive: true })
if (!(await lstat(target)).isDirectory()) throw new Error('Expected a regular archive directory')
const temp = await mkdtemp(resolve(target, '.pack-'))
try {
  for (const kind of ['react', 'policy']) {
    const name = '@xgc2/ui-' + kind
    const entry = lock.packages['node_modules/' + name]
    if (!/^\d+\.\d+\.\d+$/.test(entry.version)) throw new Error('Expected a pinned version')
    const slug = 'xgc2-ui-' + kind + '-' + entry.version
    const src = resolve(root, 'vendor/ui', slug)
    const file = slug + '.tgz'
    const out = resolve(temp, file)
    if (entry.resolved !== 'file:ui-tarballs/' + file || !(await lstat(src)).isDirectory()) {
      throw new Error('Unexpected UI source for ' + name)
    }
    const receipt = JSON.parse(execFileSync(process.execPath, [
      resolve(import.meta.dirname, 'pack_vendored_ui.mjs'), '--src', src, '--out', out,
    ], { encoding: 'utf8' }))
    const sri = 'sha512-' + createHash('sha512').update(await readFile(out)).digest('base64')
    if (sri !== entry.integrity || receipt.name !== name ||
        receipt.version !== entry.version || receipt.license !== entry.license) {
      throw new Error('Local UI package does not match its lock entry for ' + name)
    }
    await rename(out, resolve(target, file))
  }
} finally {
  await rm(temp, { force: true, recursive: true })
}
