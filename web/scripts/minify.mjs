import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { transform } from 'esbuild'

const target = resolve(import.meta.dirname, '../../internal/mediaedge/player/player.js')
const source = await readFile(target, 'utf8')
const result = await transform(source, {
  charset: 'utf8',
  format: 'esm',
  legalComments: 'none',
  minify: true,
  target: 'es2022',
})

// Distribute the applicable notices with each asset, including direct downloads.
const notices = async name => {
  const text = await readFile(resolve(import.meta.dirname, '../notices', name), 'utf8')
  if (text.includes('*/')) throw new Error('Unsafe notice delimiter')
  return text.trimEnd()
}
const ui = await notices('ui.txt')
const react = await notices('react.txt')
const style = resolve(import.meta.dirname, '../../internal/mediaedge/player/player.css')
const css = await readFile(style, 'utf8')
await writeFile(target, '/*!\n' + ui + '\n\n' + react + '\n*/\n' + result.code)
await writeFile(style, '/*!\n' + ui + '\n*/\n' + css)
