const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)]
// One module record supplies the guide link, accordion icon and product image.
const moduleTopics = guideTopics.filter((topic) => topic.image)
const sources = ['Zammad', 'Teams', 'Microsoft 365']
const choices = sources.map(() => 0)
let lang = kySite.initialLanguage(document),
  copy = messages[lang]
let scene = 0,
  mod = 0,
  decision = 0

function renderLang(language) {
  lang = language
  copy = messages[lang]
  kySite.localize(document, lang, copy)

  $('#scenarios').innerHTML = copy.scenes
    .map(({ label }, i) => `<button data-idx="${i}">${label}</button>`)
    .join('')
  $('#modules').innerHTML = copy.items
    .map(
      ([title, detail], i) =>
        `<button data-idx="${i}" aria-controls="enlarge industry">
       <svg aria-hidden="true"><use href="${kySite.asset('ui.svg')}#i-${moduleTopics[i].icon}"/></svg>
       ${title}<span class="revealCopy"><span>${detail}</span></span>
     </button>`
    )
    .join('')
  $('#faqs').innerHTML = copy.faq
    .map(
      ([question, answer], i) =>
        `<details ${i === 0 ? 'open' : ''}><summary>${question}</summary><p>${answer}</p></details>`
    )
    .join('')
  flow()
  tour()
  signal('localechange')
}

function workflowStep(title, detail, state = '') {
  const symbol = state === 'declined' ? 'x' : 'tick'
  const mark = state === 'wait' ? '…' : `<svg aria-hidden="true"><use href="#${symbol}"/></svg>`
  return `<section class="step"><span class="${state}">${mark}</span>
    <div><b>${title}</b><p>${detail}</p></div></section>`
}

function auditTrail(action) {
  const { title, headings, reviewers, approved, declined } = copy.auditLabels
  const { prompt, result } = copy.scenes[scene]
  const labels = [copy.originalRequest, ...headings, copy.auditOutcome]
  const values = [prompt, sources[scene], action, reviewers[scene], decision === 1 ? approved : declined,
    decision === 1 ? result : copy.no]
  const rows = values.map((value, i) => `<div><dt>${labels[i]}</dt><dd>${value}</dd></div>`)
  return `<details class="record"><summary>${title}</summary><dl>${rows.join('')}</dl></details>`
}

function flow(focus = false) {
  const { prompt, check, evidence, action, result } = copy.scenes[scene]
  all('#scenarios button').forEach((el, i) => el.setAttribute('aria-pressed', scene === i))
  let review = workflowStep(copy.review, action, 'wait')
  if (decision === 1) review = workflowStep(copy.approved, result)
  if (decision === -1) review = workflowStep(copy.declined, copy.no, 'declined')

  const buttons =
    decision === 0
      ? `<button value="1" class="btn blue">${copy.approve}</button><button value="-1" class="btn light">${copy.decline}</button>`
      : `<button value="0" class="btn light">${copy.reset}</button>`

  $('#flow').innerHTML = `<div class="prompt">${prompt}</div>
    ${workflowStep(check, evidence)}${review}
    <div class="flowactions">${buttons}</div>
    ${decision === 0 ? '' : auditTrail(action)}`
  signal('flowpaint')
  if (focus) $('.flowactions button').focus({ preventScroll: true })
}
function applyDecision(value) {
  decision = choices[scene] = value
  flow(true)
  signal('decision')
}
$('#flow').onclick = (e) => {
  const b = e.target.closest('.flowactions > button')
  if (b) applyDecision(+b.value)
}
function selectScene(index) {
  if (scene === index) return
  scene = index
  decision = choices[scene]
  flow()
  signal('scenario')
}
$('#scenarios').onclick = (e) => {
  let b = e.target.closest('button')
  if (b) selectScene(+b.dataset.idx)
}
function signal(name) {
  document.dispatchEvent(new Event(name))
}
function showShot(img, i, direction) {
  const src = kySite.asset(moduleTopics[i].image)
  if (direction && typeof transitionShot === 'function') transitionShot(img, src, direction)
  else img.src = src
  img.alt = 'KYRONIQ · ' + copy.items[i][0]
}
function tour(direction = 0) {
  all('#modules button').forEach((b, i) => {
    b.setAttribute('aria-expanded', i === mod)
    b.querySelector('.revealCopy').setAttribute('aria-hidden', i !== mod)
  })
  showShot($('#screen'), mod, direction)
  $('#details').textContent = copy.explore + ' · ' + copy.items[mod][0]
  $('#details').href = '#guide-' + moduleTopics[mod].id
}
function chooseModule(i, dir = Math.sign(i - mod)) {
  if (i === mod) return
  mod = i
  tour(dir)
  signal('modulechange')
}
$('#modules').onclick = (e) => {
  const b = e.target.closest('button')
  if (b) chooseModule(+b.dataset.idx)
}
$('#modules').onkeydown = (e) => {
  const buttons = all('#modules button'),
    i = buttons.indexOf(e.target),
    n = buttons.length
  if (i < 0 || e.altKey || e.ctrlKey || e.metaKey) return
  const dir = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -1, ArrowRight: 1, Home: -i, End: n - i - 1 }[
    e.key
  ]
  if (dir === undefined) return
  e.preventDefault()
  const next = (i + n + dir) % n
  chooseModule(next, Math.sign(dir) || Math.sign(next - mod))
  buttons[next].focus()
}
const dialog = $('#preview')
const scroller = $('.scroller'),
  photo = $('.scroller img')
// Every view uses the original screenshot. The controls live outside the image.
// The overview opens on the workspace. Enlarging a chapter preserves the list order.
const overviewOrder = [1, 0, 2, 3, 4, 5],
  moduleOrder = moduleTopics.map((_, i) => i)
let order = overviewOrder,
  slide = 1,
  advance
function playback(on) {
  clearInterval(advance)
  advance = null
  if (on) advance = setInterval(() => stepSlide(1), 5800)
  $('#auto use').setAttribute('href', on ? '#pause' : '#play')
  $('#auto').setAttribute('aria-label', on ? copy.pauseTour : copy.show)
  $('#auto').setAttribute('aria-pressed', String(on))
}
function setSlide(i, direction) {
  const delta = order.indexOf(i) - order.indexOf(slide)
  const dir = direction ?? (Math.abs(delta) > order.length / 2 ? -Math.sign(delta) : Math.sign(delta))
  slide = i
  showShot(photo, i, dialog.open && !scroller.classList.contains('zoomed') ? dir : 0)
  $('#imageName').textContent = narrowTour.matches ? copy.items[i][0] : photo.alt
  $('#screenNumber').textContent = (order.indexOf(i) + 1) + ' / ' + order.length
  // Pin each close-up to a real region of its own screenshot.
  photo.style.setProperty('--detail', ['98% 52%', '23% 22%', '52% 32%', '30% 36%', '96% 40%', '56% 43%'][i])
  $('#slideText').textContent = copy.items[i][1]
  $('#zoom').setAttribute('aria-pressed', 'false')
  scroller.classList.remove('zoomed')
  all('#frames button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.index === i)))
  scroller.scrollTo(0, 0)
  if (dialog.open) signal('slidechange')
}
function stepSlide(d) {
  setSlide(order[(order.indexOf(slide) + d + order.length) % order.length], d)
}
const narrowTour = matchMedia('(max-width: 610px)')
function detailMode(on) {
  scroller.classList.toggle('detail', on)
  $('#screenMode').textContent = on ? copy.wholeScreen : copy.showDetail
}
$('#screenMode').onclick = () => {
  playback(false)
  finishShot(photo)
  scroller.classList.remove('zoomed')
  $('#zoom').setAttribute('aria-pressed','false')
  detailMode(!scroller.classList.contains('detail'))
}
for (const [id, dir] of [['prevScreen',-1], ['nextScreen',1]]) {
  $('#'+id).onclick = () => {
    playback(false)
    stepSlide(dir)
  }
}
narrowTour.addEventListener('change', () => {
  if (!dialog.open) return
  playback(false)
  detailMode(narrowTour.matches)
  setSlide(slide)
})
function showImage(i, play = false, sequence = overviewOrder) {
  detailMode(narrowTour.matches && play)
  order = sequence
  $('#frames').innerHTML = order
    .map(
      (j) =>
        '<button data-index="' +
        j +
        '" aria-label="' +
        copy.items[j][0] +
        '"><img alt="" src="' +
        kySite.asset(moduleTopics[j].image) +
        '"></button>'
    )
    .join('')
  setSlide(i)
  dialog.showModal()
  $('#closePreview').focus({ preventScroll: true })
  playback(play && !narrowTour.matches && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  signal('slidechange')
}
$('#frames').onclick = (e) => {
  const b = e.target.closest('button')
  if (!b) return
  playback(false)
  setSlide(+b.dataset.index)
}
$('#auto').onclick = () => {
  if (scroller.classList.contains('zoomed')) setSlide(slide)
  playback(!advance)
}
$('#openHero').onclick = () => showImage(1, true)
$('#dashboard').onclick = () => showImage(1)
$('#enlarge').onclick = () => showImage(mod, false, moduleOrder)
dialog.onclose = () => {
  playback(false)
  finishShot(photo)
  if (order === moduleOrder) chooseModule(slide)
}
dialog.onkeydown = (e) => {
  if (
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    scroller.classList.contains('zoomed') ||
    !['ArrowLeft', 'ArrowRight'].includes(e.key)
  )
    return
  e.preventDefault()
  playback(false)
  stepSlide(e.key === 'ArrowRight' ? 1 : -1)
  if (e.target.closest('#frames')) $('#frames [aria-pressed=true]').focus({ preventScroll: true })
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && dialog.open) playback(false)
})
$('#film').onclick = () => playback(false)
$('#closePreview').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close()
}
$('#zoom').onclick = photo.onclick = (e) => {
  playback(false)
  finishShot(photo)
  const r = photo.getBoundingClientRect()
  const detail = scroller.classList.contains('detail')
  const fit = detail ? Math.max : Math.min
  const scale = fit(r.width / photo.naturalWidth, r.height / photo.naturalHeight)
  const [w, h] = photo.naturalWidth
    ? [photo.naturalWidth * scale, photo.naturalHeight * scale]
    : [r.width, r.height]
  // Map a tap back onto the full screenshot, including the offset of a phone crop.
  const [fx, fy] = detail
    ? photo.style.getPropertyValue('--detail').split(' ').map(value => parseFloat(value) / 100)
    : [0.5, 0.5]
  const [x, y] = e.currentTarget === photo && w && h
    ? [(e.clientX - r.left - (r.width - w) * fx) / w, (e.clientY - r.top - (r.height - h) * fy) / h]
    : [fx, fy]
  const expand = scroller.classList.toggle('zoomed')
  $('#zoom').setAttribute('aria-pressed', String(expand))
  scroller.scrollTo(
    expand ? x * photo.clientWidth - scroller.clientWidth / 2 : 0,
    expand ? y * photo.clientHeight - scroller.clientHeight / 2 : 0
  )
}
function closeMenus(mobile = true) {
  all('.down').forEach((b) => b.setAttribute('aria-expanded', false))
  if (mobile) {
    $('nav').classList.remove('open')
    $('.toggle').setAttribute('aria-expanded', false)
    $('.toggle use').setAttribute('href', '#menuIcon')
  }
}
document.addEventListener('click', (e) => {
  let target = e.target.closest('button,a')
  if (target?.matches('.toggle')) {
    let show = !$('nav').classList.contains('open')
    closeMenus()
    $('nav').classList.toggle('open', show)
    target.setAttribute('aria-expanded', show)
    $('.toggle use').setAttribute('href', show ? '#x' : '#menuIcon')
    return
  }
  if (target?.matches('.down')) {
    let show = target.getAttribute('aria-expanded') !== 'true'
    closeMenus(!target.closest('nav'))
    target.setAttribute('aria-expanded', show)
    return
  }
  if (
    target?.matches('#locales a') &&
    !e.defaultPrevented &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.shiftKey &&
    !e.altKey
  ) {
    // Static pages have distinct SEO and language metadata. Only the single-page
    // preview swaps text in place and keeps its chosen language in the query.
    if (document.documentElement.hasAttribute('data-static')) {
      target.hash = location.hash
      const choice = new URL(location.href).searchParams.get('solution')
      if (choice) {
        const to = new URL(target.href)
        to.searchParams.set('solution', choice)
        target.href = to.href
      }
    } else {
      e.preventDefault()
      const address = new URL(location.href)
      address.searchParams.set('lang', target.lang)
      history.replaceState(history.state, '', address)
      renderLang(target.lang)
      $('.lang').focus()
    }
  }
  closeMenus()
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    let b = $('.down[aria-expanded=true]') || $('.toggle[aria-expanded=true]')
    if (b) {
      closeMenus(!b.matches('.down'))
      b.focus()
    }
  }
})
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('header')) closeMenus()
})
renderLang(lang)
document.documentElement.removeAttribute('data-preview-loading')
$('#previewIndex')?.remove()
