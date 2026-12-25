const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const { setTimeout: delay } = require('node:timers/promises')
const { JSDOM } = require('jsdom')
const { assets, overlay } = require('../scripts/handoff.cjs')
const copy = require('../docs/content.js')
const topics = require('../docs/topics.js')

const locales = [
  { lang: 'en', folder: 'en-us', demo: '/en-us/demo', platform: '/en-us/platform' },
  { lang: 'el', folder: 'el-gr', demo: '/demo', platform: '/platforma' },
  { lang: 'bg', folder: 'bg-bg', demo: '/bg-bg/demo', platform: '/bg-bg/platform' },
]
const bundle = assets()
const staging = overlay(bundle)
const production = overlay(bundle, true)
const origin = 'https://staging.invalid/nested/'
function checkHeadlines(doc, lang) {
  const { heading, accent, platformTitle } = copy[lang]
  const headline = heading + ' ' + accent
  assert.equal(doc.querySelector('h1').textContent, headline)
  assert.equal(doc.querySelector('h1 em').textContent, accent)
  assert.equal(doc.title, 'KYRONIQ — ' + headline)
  assert.equal(doc.querySelector('#platform h2').textContent, platformTitle)
  assert.notEqual(headline, platformTitle)
}
const read = (files, name) => {
  assert.ok(Object.hasOwn(files, name), 'Missing asset ' + name)
  return Buffer.from(files[name]).toString('utf8')
}

function localPath(value, base) {
  const url = new URL(value, base)
  assert.ok(url.href.startsWith(origin), 'Asset escaped the package ' + url)
  return url.pathname.slice('/nested/'.length)
}

function checkLinks(doc, files) {
  const ids = [...doc.querySelectorAll('[id]')].map((e) => e.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const node of doc.querySelectorAll('[src],link[rel=stylesheet],link[rel=preload],use[href]')) {
    const ref = node.getAttribute('src') ?? node.getAttribute('href')
    if (ref.startsWith('#')) continue
    const name = localPath(ref, doc.URL)
    assert.ok(Object.hasOwn(files, name), 'Missing ' + name)
  }
  for (const link of doc.querySelectorAll('a[href^="#"]')) {
    const target = link.hash.slice(1)
    if (target.startsWith('guide-'))
      assert.ok(
        topics.some((t) => 'guide-' + t.id === target),
        target
      )
    else assert.ok(doc.getElementById(target), target)
  }
}

test('the overlay contains only shared assets and three entry points', () => {
  const keys = Object.keys(production)
  assert.deepEqual(
    keys.filter((name) => !name.startsWith(bundle.folder)),
    locales.map((l) => l.folder + '/index.html')
  )
  assert.match(bundle.folder, /^assets\/kyroniq-[a-f0-9]{12}\/$/)
  const sheet = bundle.folder + 'homepage.css'
  for (const match of read(production, sheet).matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    if (match[1].startsWith('data:') || match[1].startsWith('#')) continue
    const name = localPath(match[1], origin + sheet)
    assert.ok(Object.hasOwn(production, name), name)
  }
})

// No network or browser automation. Exercise the shipped classic scripts together
// in a DOM with reduced motion and stand-ins for layout-only browser APIs.
function openPage(t, url, files) {
  const preview = !files
  const get = preview
    ? (name) => fs.readFileSync(path.join(__dirname, '../docs', name), 'utf8')
    : (name) => read(files, name)
  const dom = new JSDOM(get(localPath(url, origin) + 'index.html'), {
    url: origin + url,
    runScripts: 'outside-only',
    pretendToBeVisual: true,
  })
  const w = dom.window,
    doc = w.document
  const $ = (s) => doc.querySelector(s),
    all = (s) => [...doc.querySelectorAll(s)]
  const errors = []
  w.addEventListener('error', (e) => errors.push(String(e.error)))
  t.after(() => {
    w.close()
    assert.deepEqual(errors, [])
  })
  w.matchMedia = (q) => ({
    matches: q.includes('reduce') || q.includes('min-width'),
    addEventListener() {},
    removeEventListener() {},
  })
  w.ResizeObserver =
    w.IntersectionObserver =
    w.PerformanceObserver =
    w.MutationObserver =
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
        takeRecords() {
          return []
        }
      }
  doc.fonts = { ready: Promise.resolve() }
  w.performance.getEntriesByType = () => []
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false
    this.dispatchEvent(new w.Event('close'))
  }
  const el = w.HTMLElement.prototype
  el.scrollIntoView = el.scrollTo = w.scrollBy = w.scrollTo = () => {}
  el.getAnimations = () => []
  el.getClientRects = () => [{}]
  el.animate = () => ({ cancel() {}, finished: Promise.resolve() })
  w.HTMLCanvasElement.prototype.getContext = () => null
  w.CSS = { supports: () => false, escape: (s) => s }
  w.TextEncoder = TextEncoder
  w.TextDecoder = TextDecoder
  for (const script of all('script[src]')) {
    const filename = localPath(script.src, doc.URL)
    new vm.Script(get(filename), { filename }).runInContext(dom.getInternalVMContext())
  }
  return { w, doc, $, all, run: (code) => vm.runInContext(code, dom.getInternalVMContext()) }
}

for (const { lang, folder, demo, platform } of locales) {
  test(lang + ' static HTML has working links without scripts and distinct publishing metadata', () => {
    assert.deepEqual(Object.keys(copy[lang]).sort(), Object.keys(copy.en).sort())
    for (const files of [staging, production]) {
      const html = read(files, folder + '/index.html')
      const dom = new JSDOM(html, { url: origin + folder + '/' })
      const doc = dom.window.document
      const $ = (s) => doc.querySelector(s)
      const live = files === production
      assert.equal(doc.documentElement.lang, lang)
      checkHeadlines(doc, lang)
      if (live) assert.equal($('meta[property="og:title"]').content, doc.title)
      assert.equal($('meta[name=robots]').content, live ? 'index,follow' : 'noindex,nofollow')
      assert.equal(Boolean($('[data-preview-only]')), !live)
      assert.equal(
        $('link[rel=canonical]')?.href,
        live ? 'https://kyroniq.ai/' + folder + '/' : undefined
      )
      assert.equal(doc.querySelectorAll('link[hreflang]').length, live ? 4 : 0)
      assert.equal(doc.querySelectorAll('link[rel=stylesheet]').length, 1)
      assert.equal(doc.querySelectorAll('#productIndex li a').length, 13)
      assert.equal($('#productIndex li a').href, 'https://kyroniq.ai' + platform)
      assert.equal($('.login').href, 'https://portal.kyroniq.gr/')
      for (const location of ['header', '.hero', '.end', '#demo']) {
        assert.equal($(location + ' [data-link=demo]').href, 'https://kyroniq.ai' + demo)
      }
      for (const locale of locales)
        assert.equal($('#locales [lang=' + locale.lang + ']').href, origin + locale.folder + '/')
      assert.doesNotMatch(html, /\bROI\b|#roi|€|\ufffd/)
      checkLinks(doc, files)
      dom.window.close()
    }
  })

  test(
    lang + ' interactive page opens every guide, module, workflow and the local planner',
    async (t) => {
      const { w, doc, $, all, run } = openPage(t, folder + '/', production)
      for (let i = 0; i < 60 && !$('#moduleChoices .kyTrigger'); i++) await delay(5)
      assert.ok($('#moduleChoices .kyTrigger'), 'Glass controls mounted')
      assert.ok(!doc.documentElement.hasAttribute('data-fallback'))
      assert.equal($('#productIndex'), null)
      const guides = new Set()
      for (const [index, count] of [4, 6, 3].entries()) {
        all('#guideGroups button')[index].click()
        assert.equal(all('.guideLink').length, count)
        for (const link of all('.guideLink')) {
          guides.add(link.hash)
          link.click()
          assert.ok($('#guideReader').open)
          assert.equal($('#guideTitle').textContent, link.querySelector('strong').textContent)
          assert.equal($('#guideLead').textContent, link.querySelector('.guideBrief').textContent)
          assert.ok(all('#guideBody section').length >= 3)
          assert.equal($('#guideSource').hostname, 'kyroniq.ai')
          assert.equal(w.location.hash, link.hash)
          assert.doesNotMatch($('#guideReader').textContent, /undefined|\bROI\b|€|\ufffd/)
          $('#guideNext').click()
          assert.notEqual(w.location.hash, link.hash)
          $('#guideClose').click()
          for (let i = 0; i < 60 && $('#guideReader').open; i++) await delay(5)
          assert.ok(!$('#guideReader').open)
        }
      }
      assert.equal(guides.size, 13)
      for (let i = 0; i < 6; i++) {
        run('chooseModule(' + i + ')')
        assert.ok(guides.has($('#details').hash))
        assert.ok(Object.hasOwn(production, localPath($('#screen').src, doc.URL)))
      }
      for (let i = 0; i < 3; i++) {
        run('selectScene(' + i + ')')
        for (const n of [1, 0, -1, 0]) {
          run('applyDecision(' + n + ')')
          assert.equal(Boolean($('#flow .record')), n !== 0)
          assert.doesNotMatch($('#flow').textContent, /undefined|€|\ufffd/)
        }
        all('#policies button')[i].click()
        for (const opt of $('#vendor').options) {
          $('#vendor').value = opt.value
          $('#vendor').dispatchEvent(new w.Event('change'))
          assert.ok($('#routeExplanation').textContent.includes(i === 2 ? 'Ollama' : opt.value))
        }
      }
      $('#tailored').click()
      assert.ok($('#demo').open)
      assert.equal($('#demoWho').options.length, 10)
      $('#demoWho').value = '8'
      $('#demoWho').dispatchEvent(new w.Event('change'))
      assert.equal($('#demoSystems').value, $('#sceneTools').textContent)
      $('#demoGoal').value = 'SampleNote'
      $('#demoGoal').dispatchEvent(new w.Event('input'))
      let brief = ''
      w.navigator.clipboard = {
        writeText: async (text) => {
          brief = text
        },
      }
      $('#copyBrief').click()
      await delay(10)
      assert.match(brief, /SampleNote/)
      assert.doesNotMatch(brief, /undefined|\bROI\b|€|\bpayback\b/i)
      assert.equal($('#continueDemo').href, 'https://kyroniq.ai' + demo)
      assert.doesNotMatch(w.location.href, /SampleNote/)
      $('#dismissDemo').click()
      $('#m365').click()
      assert.ok($('#catalog').open)
      $('#catalog .custom a').click()
      assert.ok($('#guideReader').open && $('#catalog').open)
      await delay(20)
      checkLinks(doc, production)
    }
  )
}

test('preview remembers the language, preserves deep links and retains credit', async (t) => {
  const { w, doc, $ } = openPage(t, '?lang=el#guide-security')
  assert.equal(doc.documentElement.lang, 'el')
  assert.ok($('#guideReader').open)
  $('#guideClose').click()
  assert.equal(w.location.hash, '#technical')
  for (const lang of ['bg', 'en', 'el']) {
    $('#locales [lang=' + lang + ']').click()
    assert.equal(doc.documentElement.lang, lang)
    checkHeadlines(doc, lang)
    assert.equal(w.location.search, '?lang=' + lang)
    assert.equal(w.location.hash, '#technical')
    assert.match($('footer').textContent, /Baljeet Singh/)
  }
  await delay(40)
})

test('one glass toolbar follows the pointer, supports arrows, and keeps localized links', async (t) => {
  const { w, doc, $, all } = openPage(t, '?lang=en')
  const key = (node, key) =>
    node.dispatchEvent(new w.KeyboardEvent('keydown', { bubbles: true, cancelable: true, key }))
  const until = async (ready) => {
    for (let i = 0; i < 80 && !ready(); i++) await delay(15)
    assert.ok(ready(), String(ready))
  }
  await until(() => $('#primaryNav .navOption'))
  assert.equal(all('#primaryNav [role=toolbar]').length, 1)
  assert.equal(all('#primaryNav [data-glass-host]').length, 1)
  assert.equal(all('#primaryNav .navOption').length, 5)
  const [platform, solutions] = all('#primaryNav button')
  const panel = $('#primaryLinks')
  platform.click()
  await until(() => panel.hasAttribute('data-open'))
  assert.equal(platform.getAttribute('aria-expanded'), 'true')
  assert.equal(all('#primaryLinks a').length, 6)
  assert.ok(panel.hasAttribute('data-open'))
  platform.dispatchEvent(new w.MouseEvent('pointerout', { bubbles: true, relatedTarget: solutions }))
  solutions.dispatchEvent(new w.MouseEvent('pointerover', { bubbles: true, relatedTarget: platform }))
  await until(() => solutions.getAttribute('aria-expanded') === 'true')
  assert.equal($('#primaryLinks'), panel)
  assert.equal(platform.getAttribute('aria-expanded'), 'false')
  assert.equal(solutions.getAttribute('aria-expanded'), 'true')
  assert.equal(all('#primaryLinks a').length, 4)
  key(solutions, 'ArrowDown')
  assert.equal(doc.activeElement, $('#primaryLinks a'))
  key(doc.activeElement, 'ArrowUp')
  assert.equal(doc.activeElement, $('#primaryLinks a:last-child'))
  key(doc.activeElement, 'Escape')
  await until(() => !panel.hasAttribute('data-open'))
  assert.equal(doc.activeElement, solutions)
  assert.equal(panel.hasAttribute('data-open'), false)
  assert.equal(solutions.getAttribute('aria-expanded'), 'false')
  for (const lang of ['bg', 'el', 'en']) {
    $('#locales [lang=' + lang + ']').click()
    const label = $('#navigation [data-t=platform]').textContent
    await until(() => (platform.querySelector('.sr-only') || platform).textContent.trim() === label)
    solutions.click()
    await until(() => panel.hasAttribute('data-open'))
    const destinations = (selector) =>
      all(selector + ' a').map((a) => [a.textContent.trim(), a.hash, a.dataset.scope])
    assert.deepEqual(destinations('#primaryLinks'), destinations('#solutionLinks'))
    $('#primaryLinks a[data-scope="1"]').click()
    await until(() => !panel.hasAttribute('data-open'))
    assert.equal($('#scope [aria-pressed=true]'), all('#scope button')[1])
    assert.equal(panel.hasAttribute('data-open'), false)
  }
})
