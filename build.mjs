import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'
import { basename, extname } from 'node:path'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { existsSync } from 'node:fs'

// shadcn 4.24.1 deduplicates words in non-class literals, including SVG
// viewBoxes and the single space used for keyboard events. Keep its install
// read-only. Bundle the exact strings from the published component registry.
const originals = JSON.parse(await readFile('registry-strings.json', 'utf8'))
const notices = ['Liquid Glass UI\n' + (await readFile('LICENSE-liquid-glass.txt', 'utf8'))]
for (const name of ['react', 'react-dom', 'scheduler', '@ui-sdk/core', '@ui-sdk/react', 'tailwindcss'])
  notices.push(name + '\n' + (await readFile('node_modules/' + name + '/LICENSE', 'utf8')))
await writeFile('docs/controls-licenses.txt', notices.join('\n\n').replace(/\r?\n/g, '\r\n'))
const strings = {
  name: 'registry-literals',
  setup(builder) {
    // Resolve in the project only, including on hosts with restricted parent directories.
    builder.onResolve({ filter: /.*/ }, ({ path, importer, kind }) => {
      const req = createRequire(importer || import.meta.url)
      const key =
        kind === 'entry-point' || path.startsWith('@/') ? resolve(path.replace(/^@\//, '')) : path
      for (const suffix of ['', '.tsx', '.ts']) {
        try {
          const file = req.resolve(key + suffix)
          if (existsSync(file)) return { path: file, namespace: 'site' }
        } catch {
          /* try extension */
        }
      }
      throw Error('Cannot resolve ' + path + ' from ' + importer)
    })
    builder.onLoad({ filter: /.*/, namespace: 'site' }, async ({ path }) => {
      const pairs = originals[basename(path)]
      if (!pairs)
        return {
          contents: await readFile(path, 'utf8'),
          loader: extname(path) === '.mjs' ? 'js' : extname(path).slice(1),
        }
      const lines = (await readFile(path, 'utf8')).split(/\r?\n/)
      for (const [line, [installed, published, start]] of Object.entries(pairs)) {
        const s = lines[line - 1]
        if (
          s.slice(start, start + installed.length) !== installed ||
          !['"', "'", '`'].includes(s[start - 1])
        )
          throw Error('Recheck registry literals after component upgrade: ' + path + ' ' + line)
        lines[line - 1] = s.slice(0, start) + published + s.slice(start + installed.length)
      }
      return { contents: lines.join('\n'), loader: extname(path).slice(1) }
    })
  },
}

await build({
  entryPoints: ['controls.tsx'],
  bundle: true,
  minify: true,
  plugins: [strings],
  target: 'es2022',
  format: 'iife',
  jsx: 'automatic',
  outfile: 'docs/kit.js',
  define: { 'process.env.NODE_ENV': '"production"' },
})

// Match the tracked bundles on all platforms, including Windows checkouts.
for (const name of ['kit.js', 'kit.css']) {
  const file = 'docs/' + name
  const bundle = await readFile(file, 'utf8')
  await writeFile(file, bundle.replace(/\r?\n/g, '\r\n'))
}
