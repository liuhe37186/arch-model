// Standalone build for dsh-harness-arch-model-bundle.
// Replaces the private monorepo scaffolding this repository originally
// extended (`../../client/tsdown.client.ts`, `../../tsconfig.base.json`,
// `../../tsconfig.base.client.json`), so any checkout can rebuild the
// published lib/ artifacts:
//
//   1. tsc -p tsconfig.json          -> lib/types/ (host entry + types)
//   2. tsc -p tsconfig.client.json  -> lib/types/ui/ (client entry)
//   3. esbuild lib/types/index.js    -> lib/index.js  (host, ESM, externals kept)
//   4. esbuild lib/types/ui/index.js -> lib/client.js (web client wrapped in
//      the DSH `window.__ModuleLoader__.load` envelope; CSS modules hashed by
//      esbuild's `local-css` loader and inlined into `meta.stylesheets` so the
//      class map in the JS and the stylesheet text stay consistent)
import { build } from 'esbuild'
import { readFile, writeFile, rm, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'

const PKG = JSON.parse(await readFile('package.json', 'utf8'))
const NAME = PKG.name
const CSS_SOURCE_PATH = 'src/ui/ArchWebView.module.css'

async function runTsc (args) {
  const { spawnSync } = await import('node:child_process')
  const r = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', ...args], { stdio: 'inherit' })
  if (r.status !== 0) throw new Error(`tsc ${args.join(' ')} failed with ${r.status}`)
}

await rm('lib/types', { recursive: true, force: true })
await rm('lib/tsconfig.tsbuildinfo', { force: true })
await rm('lib/tsconfig.client.tsbuildinfo', { force: true })
await mkdir('lib/.build', { recursive: true })
await runTsc(['-p', 'tsconfig.json'])
await runTsc(['-p', 'tsconfig.client.json'])
// tsc emits JS/DTS only; copy the CSS module source next to the emitted UI JS
// so esbuild's `local-css` loader can resolve it from lib/types/ui/.
const { copyFile } = await import('node:fs/promises')
await copyFile('src/ui/ArchWebView.module.css', 'lib/types/ui/ArchWebView.module.css')

// --- host bundle: plain ESM, every runtime dependency external ---
await build({
  entryPoints: ['lib/types/index.js'],
  outfile: 'lib/index.js',
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  external: ['@deepseek-ai/*', 'js-yaml', 'zod'],
  sourcemap: true,
})

// --- web client bundle: CJS body collected in memory ---
const client = await build({
  entryPoints: [{ in: 'lib/types/ui/index.js', out: 'client-body' }],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: 'es2020',
  external: ['react', 'react/jsx-runtime'],
  loader: { '.css': 'local-css' },
  outdir: 'lib/.build',
  minify: false,
  write: false,
  sourcemap: false,
})
const bodyFile = client.outputFiles.find(f => f.path.endsWith('client-body.js'))
const cssFile = client.outputFiles.find(f => f.path.endsWith('.css'))
if (bodyFile === undefined || cssFile === undefined) {
  throw new Error('esbuild did not emit client-body.js or its css companion')
}
const body = bodyFile.text
const cssText = cssFile.text

// CSS as a template literal: escape backslashes, backticks and ${ sequences.
const cssLiteral = cssText.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${')
// Match the published client.js envelope: the loader factory body is a CJS
// module body (module/exports scaffolding in the prefix, `return
// module.exports` in the suffix) so the esbuild CJS output drops in directly.
const prefix = `window.__ModuleLoader__.load({id:\`${NAME}\`,factory:require=>{var module={exports:{}};var exports=module.exports;`
const suffix = `return module.exports},meta:()=>({stylesheets:{'${CSS_SOURCE_PATH}':{text:context=>\`${cssLiteral}\`}}})});\n`
await writeFile('lib/client.js', prefix + body + suffix)

await rm('lib/.build', { recursive: true, force: true })
console.log('built lib/index.js and lib/client.js for', NAME)
