// Make a static, homepage-only overlay. No uploads, host configuration or writes
// to the existing site. Build the archive from memory, never from a stale out/.
const { createHash } = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')
const { JSDOM } = require('jsdom')
const { transformSync } = require('esbuild')
const { zipSync, strToU8 } = require('fflate')
const site = require('../docs/site.js')
const messages = require('../docs/content.js')
const topics = require('../docs/topics.js')

const root = path.resolve(__dirname, '..')
const source = path.join(root, 'docs')
const read = (file) => fs.readFileSync(path.join(source, file))
const text = (file) => read(file).toString('utf8').replace(/\r\n/g, '\n')
const template = text('index.html')
const stylesheet = 'homepage.css'

function localFile(url) {
  const name = url.split(/[?#]/)[0]
  if (!/^[\w.-]+\.[\w]+$/.test(name)) throw new Error('Expected a local asset: ' + url)
  return name
}

function assets() {
  const doc = new JSDOM(template).window.document
  const files = {}
  // Use the template as the single source of truth for cascade and script order.
  const css = Array.from(doc.querySelectorAll('link[rel=stylesheet]'), (el) =>
    text(localFile(el.getAttribute('href')))
  )
  const result = transformSync(css.join('\n'), { loader: 'css', minify: true, charset: 'utf8' })
  if (result.warnings.length) throw new Error(result.warnings.map((x) => x.text).join('\n'))
  files[stylesheet] = strToU8(result.code)
  for (const el of doc.querySelectorAll('script[src]')) {
    const name = localFile(el.getAttribute('src'))
    // Classic scripts share identifiers with the compiled React controls.
    // Keep top-level names intact when minifying each script independently.
    const code = text(name)
    files[name] = strToU8(
      name === 'kit.js' || name.endsWith('.min.js')
        ? code
        : transformSync(code, {
            minifyWhitespace: true,
            minifySyntax: true,
            charset: 'utf8',
            target: 'es2022',
          }).code
    )
  }
  for (const file of fs.readdirSync(source).sort()) {
    if (file === 'earth.png') continue // Uncompressed artwork, only WebP ships.
    if (/\.(jpg|svg|png|webp|avif|woff2)$/.test(file)) files[file] = read(file)
    if (/^(OFL|[\w-]+-licenses?)\.txt$/.test(file)) files[file] = strToU8(text(file))
  }
  const hash = createHash('sha256')
  for (const name of Object.keys(files).sort()) hash.update(name).update(files[name])
  return { files, folder: 'assets/kyroniq-' + hash.digest('hex').slice(0, 12) + '/' }
}

function metadata(doc, lang, production, folder) {
  const add = (tag, attrs) => {
    const node = doc.createElement(tag)
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v)
    doc.head.append(node)
  }
  const robots = doc.querySelector('meta[name=robots]')
  robots.content = 'noindex,nofollow'
  doc.querySelectorAll('meta[data-preview-only][property],meta[data-preview-only][name="twitter:card"]').forEach(n => n.remove())
  if (!production) return
  doc.querySelectorAll('[data-preview-only]').forEach((n) => n.remove())
  robots.content = 'index,follow'
  add('link', { rel: 'canonical', href: site.home(lang) })
  for (const locale of Object.keys(site.locales)) {
    add('link', { rel: 'alternate', hreflang: locale, href: site.home(locale) })
  }
  add('link', { rel: 'alternate', hreflang: 'x-default', href: site.origin + '/' })
  add('meta', { property: 'og:site_name', content: 'KYRONIQ' })
  add('meta', { property: 'og:image', content: new URL(folder + 'kyroniq-preview.jpg', site.origin).href })
  add('meta', { property: 'og:image:width', content: '1200' })
  add('meta', { property: 'og:image:height', content: '630' })
  add('meta', { property: 'og:image:alt', content: doc.title })
  add('meta', { name: 'twitter:card', content: 'summary_large_image' })
  add('meta', { property: 'og:type', content: 'website' })
  add('meta', { property: 'og:title', content: doc.title })
  add('meta', { property: 'og:description', content: messages[lang].description })
  add('meta', { property: 'og:url', content: site.home(lang) })
}

// Keep navigation and the real product links usable even before the JS arrives.
function productIndex(doc, lang) {
  const section = doc.createElement('section')
  section.id = 'productIndex'
  section.className = 'wrap section'
  const note = doc.createElement('p')
  note.textContent = messages[lang].noScript
  const languages = doc.createElement('div')
  for (const link of doc.querySelectorAll('#locales a')) languages.append(link.cloneNode(true))
  const list = doc.createElement('ul')
  for (const topic of topics) {
    const entry = doc.createElement('li')
    const link = doc.createElement('a')
    link.href = site.productPage(lang, topic.path, topic.greek)
    link.textContent = topic[lang][0][0]
    entry.append(link)
    list.append(entry)
  }
  section.append(note, languages, list)
  doc.querySelector('.hero').after(section)
}

function render(lang, folder, production) {
  const dom = new JSDOM(template)
  const doc = dom.window.document
  const html = doc.documentElement
  const prefix = '../' + folder
  doc.getElementById('previewIndex').remove()
  html.removeAttribute('data-preview-loading')
  html.setAttribute('data-static', '')
  html.setAttribute('data-fallback', '')
  html.dataset.assets = prefix
  site.localize(doc, lang, messages[lang])
  metadata(doc, lang, production, folder)
  const [first, ...rest] = doc.querySelectorAll('link[rel=stylesheet]')
  first.href = stylesheet
  rest.forEach((el) => el.remove())
  for (const el of doc.querySelectorAll(
    '[src],link[rel=stylesheet],link[rel=preload],link[rel=icon],link[rel=apple-touch-icon],use[href]:not([href^="#"])'
  )) {
    const key = el.hasAttribute('src') ? 'src' : 'href'
    const url = el.getAttribute(key)
    el.setAttribute(
      key,
      prefix + localFile(url) + (url.includes('#') ? url.slice(url.indexOf('#')) : '')
    )
  }
  productIndex(doc, lang)
  return dom.serialize()
}

function overlay(bundle, production = false) {
  const files = {}
  for (const [name, bytes] of Object.entries(bundle.files)) files[bundle.folder + name] = bytes
  for (const [lang, locale] of Object.entries(site.locales)) {
    files[locale.folder + '/index.html'] = strToU8(render(lang, bundle.folder, production))
  }
  return files
}

function write(files) {
  for (const [file, bytes] of Object.entries(files)) {
    const output = path.join(root, 'out', file)
    fs.mkdirSync(path.dirname(output), { recursive: true })
    fs.writeFileSync(output, bytes)
  }
}

function generate(handoff) {
  const bundle = assets()
  const files = {}
  for (const target of handoff ? ['staging', 'production'] : ['staging']) {
    const pages = overlay(bundle, target === 'production')
    for (const [key, value] of Object.entries(pages)) files[target + '/' + key] = value
  }
  if (handoff) files['MIGRATION.md'] = strToU8(fs.readFileSync(path.join(root, 'MIGRATION.md'), 'utf8'))
  write(files)
  if (handoff) {
    const archive = zipSync(files, { level: 6, mtime: new Date(2026, 0, 1) })
    const revision = createHash('sha256').update(archive).digest('hex').slice(0, 10)
    const name = 'KYRONIQ-V20-' + revision + '.zip'
    write({ [name]: archive })
    console.log('Created out/' + name)
  }
  console.log('Staging entry: out/staging/en-us/index.html')
}
if (require.main === module) {
  const option = process.argv[2]
  if (!['--stage', '--handoff'].includes(option)) throw new Error('Use npm run stage or npm run handoff')
  generate(option === '--handoff')
}
module.exports = { assets, overlay }
