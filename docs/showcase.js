// All connector examples are local, with the original module images as their destinations.
const toolsCatalog = [
  ['Microsoft 365', 'microsoft.svg', 1],
  ['Entra ID', 'ui.svg#i-fingerprint', 3],
  ['SharePoint', 'brands.svg#microsoftsharepoint', 4],
  ['Teams', 'brands.svg#microsoftteams', 3],
  ['Power BI', 'brands.svg#powerbi', 2],
  ['Fabric', 'ui.svg#i-layers', 2],
  ['SQL Server', 'brands.svg#microsoftsqlserver', 2],
  ['Zammad', 'ui.svg#i-inbox', 0],
  ['FortiGate', 'brands.svg#fortinet', 0],
  ['Active Directory', 'ui.svg#i-network', 0],
  ['OpenAI', 'openai.svg', 5],
  ['Anthropic', 'anthropic.svg', 5],
  ['Gemini', 'gemini.svg', 5],
  ['Ollama', 'ollama.svg', 5],
]
function toolIcon(i) {
  const asset = kySite.asset(toolsCatalog[i][1])
  return asset.includes('#')
    ? '<svg class="' +
        (toolsCatalog[i][1].startsWith('brands') ? 'filled' : '') +
        '" aria-hidden="true"><use href="' +
        asset +
        '"/></svg>'
    : '<img alt="" src="' + asset + '">'
}
function toolMark(i) {
  return toolIcon(i) + '<span>' + toolsCatalog[i][0] + '</span>'
}
const catalog = $('#catalog'),
  toolList = $('#toolList')
let selectedTool = 0,
  catalogOrigin = null
toolList.innerHTML = toolsCatalog
  .map((entry, i) => '<button data-tool="' + i + '">' + toolMark(i) + '</button>')
  .join('')
function chooseTool(index) {
  selectedTool = index
  const [name, , moduleIndex] = toolsCatalog[index]
  all('#toolList button').forEach((el, i) => el.setAttribute('aria-pressed', String(i === index)))
  $('#toolResult').innerHTML = '<h3>' + toolMark(index) + '</h3><p>' + copy.connections[index] + '</p>'
  const action = { en: 'View ', el: 'Δείτε την ενότητα · ', bg: 'Вижте модула · ' }[lang]
  $('#related span').textContent = action + copy.items[moduleIndex][0]
  if (catalog.open) reveal($('#toolResult'), { y: 4 }, 0.26)
}
function openCatalog(i, origin = $('#seeTools')) {
  catalogOrigin = origin
  chooseTool(i)
  catalog.setAttribute('aria-describedby', 'toolResult')
  catalog.showModal()
  catalog.scrollTop = 0
  $('#closeCatalog').focus({ preventScroll: true })
  pauseRail()
}
toolList.onclick = (e) => {
  const b = e.target.closest('button')
  if (!b) return
  chooseTool(Number(b.dataset.tool))
  if (catalog.scrollTop > 24) {
    if (e.detail) catalog.scrollTo({ top: 0, behavior: canMove() ? 'smooth' : 'instant' })
    else if (
      $('#toolResult').getBoundingClientRect().bottom < $('#catalogTitle').getBoundingClientRect().bottom
    ) {
      $('#related').focus({ preventScroll: true })
      catalog.scrollTo({ top: 0, behavior: canMove() ? 'smooth' : 'instant' })
    }
  }
}
$('#closeCatalog').onclick = () => catalog.close()
catalog.onclick = (e) => {
  if (e.target === catalog) catalog.close()
}
$('#related').onclick = () => {
  catalog.close()
  showImage(toolsCatalog[selectedTool][2])
}
catalog.addEventListener('close', () => {
  pauseRail()
  if (!dialog.open && !catalog.open) catalogOrigin?.focus({ preventScroll: true })
})
$('#m365').onclick = (e) => openCatalog(0, e.currentTarget)

// One complete set on either side keeps the join invisible as names change width.
const track = $('#logos'),
  port = $('#trackWindow'),
  toggle = $('#railToggle')
const count = toolsCatalog.length,
  wrapIndex = (i) => ((i % count) + count) % count
const railRest = 1.05,
  railGlide = 1.15
let at = 3,
  railVisible = false,
  stopped = reduced.matches,
  hovering = false,
  railMotion = null,
  dragX = null,
  railX = 0,
  snapping = false
const linksMarkup = toolsCatalog
  .map((_, i) => '<span class="toolMark" data-tool="' + i + '">' + toolMark(i) + '</span>')
  .join('')
track.innerHTML = Array.from(
  { length: 3 },
  () => '<div class="brandSet">' + linksMarkup + '</div>'
).join('')
const marks = all('.brandSet .toolMark')
function centerX(i) {
  const m = marks[count + i]
  return port.clientWidth / 2 - (m.parentElement.offsetLeft + m.offsetLeft + m.offsetWidth / 2)
}
function railPosition(value) {
  railX = value
  track.style.transform = 'translate3d(' + value + 'px,0,0)'
}
function highlight(i) {
  marks.forEach((m, k) => m.classList.toggle('highlight', k % count === wrapIndex(i)))
}
function pauseRail() {
  const block =
    stopped ||
    !railVisible ||
    document.hidden ||
    hovering ||
    dragX ||
    document.querySelector('dialog[open]')
  if (railMotion && !snapping) railMotion.paused(!!block)
  toggle.setAttribute('aria-label', stopped ? copy.play : copy.pause)
  toggle.title = stopped ? copy.play : copy.pause
  toggle.querySelector('use').setAttribute('href', stopped ? '#play' : '#pause')
}
function planNext() {
  railMotion?.kill()
  snapping = false
  if (!window.gsap) {
    toggle.hidden = true
    return
  }
  // Rest with a tool centered, ease to the next, then reset within the repeated span.
  const state = { x: railX }
  railMotion = gsap.timeline({
    onComplete: () => {
      at = wrapIndex(at + 1)
      railPosition(centerX(at))
      highlight(at)
      planNext()
    },
  })
  railMotion.to(
    state,
    {
      x: centerX(at + 1),
      duration: railGlide,
      ease: 'power2.inOut',
      onUpdate: () => railPosition(state.x),
    },
    railRest
  )
  railMotion.call(() => highlight(at + 1), [], railRest + railGlide * 0.48)
  pauseRail()
}
function placeRail() {
  railPosition(centerX(at))
  highlight(at)
  planNext()
}
function settleAt(destination) {
  stopped = true
  railMotion?.kill()
  snapping = true
  pauseRail()
  highlight(destination)
  at = wrapIndex(destination)
  const shift = centerX(at) - centerX(destination)
  if (shift) railPosition(railX + shift)
  const finish = () => placeRail()
  if (!canMove()) {
    finish()
    return
  }
  const state = { x: railX }
  railMotion = gsap.to(state, {
    x: centerX(at),
    duration: 0.49,
    ease: 'power3.out',
    onUpdate: () => railPosition(state.x),
    onComplete: finish,
  })
}
const observerRail = new IntersectionObserver(([entry]) => {
  railVisible = entry.isIntersecting
  pauseRail()
})
observerRail.observe(port)
new ResizeObserver(placeRail).observe(port)
document.fonts.ready.then(placeRail)
toggle.addEventListener('click', () => {
  stopped = !stopped
  pauseRail()
})
port.addEventListener('pointerenter', (e) => {
  if (e.pointerType === 'mouse') {
    hovering = true
    pauseRail()
  }
})
port.addEventListener('pointerleave', () => {
  hovering = false
  pauseRail()
})
port.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || !e.isPrimary) return
  if (snapping) placeRail()
  dragX = { id: e.pointerId, x: e.clientX, base: railX, moved: false }
  pauseRail()
})
port.addEventListener('pointermove', (e) => {
  if (!dragX || dragX.id !== e.pointerId) return
  const dx = e.clientX - dragX.x
  if (!dragX.moved && Math.abs(dx) < 7) return
  dragX.moved = true
  port.setPointerCapture(e.pointerId)
  railPosition(dragX.base + clamp(dx, -port.clientWidth * 0.87, port.clientWidth * 0.87))
})
function finishRailDrag(e) {
  if (!dragX || dragX.id !== e.pointerId) return
  const moved = dragX.moved
  dragX = null
  if (moved) {
    const nearest = marks.reduce(
      (best, m, i) =>
        Math.abs(centerX(i - count) - railX) < Math.abs(centerX(best - count) - railX) ? i : best,
      count + at
    )
    settleAt(nearest - count)
  } else pauseRail()
}
for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, finishRailDrag)
port.addEventListener('click', (e) => {
  const item = e.target.closest('[data-tool]')
  if (item) openCatalog(+item.dataset.tool)
})
$('#seeTools').onclick = () => openCatalog(at)
$('#integrations').addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault()
    settleAt(at + (e.key === 'ArrowRight' ? 1 : -1))
  }
})
document.addEventListener('visibilitychange', pauseRail)
new MutationObserver(pauseRail).observe(document.body, {
  subtree: true,
  attributes: true,
  attributeFilter: ['open'],
})
reduced.addEventListener('change', () => {
  stopped = reduced.matches
  placeRail()
})
placeRail()

// A real connection at each end of the example, kept separate from the product screenshots.
const route = $('#pipeline')
function routeState() {
  const result = decision === 1 ? 'approved' : decision === -1 ? 'declined' : 'waiting'
  route.dataset.status = result
  const badge = route.querySelector('.gate')
  badge.innerHTML =
    '<svg><use href="#' + (decision === 1 ? 'tick' : decision === -1 ? 'x' : 'pause') + '"/></svg>'
  badge.title = decision === 1 ? copy.approved : decision === -1 ? copy.declined : copy.review
}
function renderPath() {
  const [a, b] = [
    [7, 9],
    [3, 1],
    [0, 1],
  ][scene]
  const node = (i, end = false) =>
    '<span class="endpoint' +
    (end ? ' target' : '') +
    '"><i>' +
    toolIcon(i) +
    (end ? '<b class="gate" aria-hidden="true"></b>' : '') +
    '</i>' +
    toolsCatalog[i][0] +
    '</span>'
  route.innerHTML =
    '<span class="conduit" aria-hidden="true"><span class="signal"></span></span>' +
    node(a) +
    '<span class="endpoint hub"><i><span></span></i>AI Orchestrator</span>' +
    node(b, true)
  routeState()
}
function renderStory() {
  const [sector, request] = copy.cases[mod]
  $('#chapterIndex').textContent = String(mod + 1).padStart(2, '0')
  $('.chapterLine').style.setProperty('--progress', (mod + 1) / copy.items.length)
  const stage = $('.moduleStage')
  stage.dataset.module = mod
  $('#enlarge').setAttribute('aria-label', copy.enlarge + ' · ' + copy.items[mod][0])
  $('#roleLabel').textContent = sector
  $('#useCase').textContent = request
}
function stepModule(dir) {
  chooseModule((mod + dir + moduleTopics.length) % moduleTopics.length, dir)
}
$('#prevModule').onclick = () => stepModule(-1)
$('#nextModule').onclick = () => stepModule(1)
$('.tour .view').addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || !e.target.closest('button')) return
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
  e.preventDefault()
  stepModule(e.key === 'ArrowRight' ? 1 : -1)
})
function matchLocale() {
  $('#prevModule').setAttribute('aria-label', copy.moduleNav[0])
  $('#nextModule').setAttribute('aria-label', copy.moduleNav[1])
  $('#closeCatalog').setAttribute('aria-label', copy.close)
  renderPath()
  renderStory()
  pauseRail()
}
for (const link of all('[data-module]'))
  link.addEventListener('click', () => chooseModule(+link.dataset.module))
document.addEventListener('modulechange', renderStory)
document.addEventListener('scenario', renderPath)
document.addEventListener('decision', routeState)
document.addEventListener('localechange', matchLocale)
matchLocale()
const routeObserver = new IntersectionObserver(
  ([entry]) => {
    route.classList.toggle('visible', entry.isIntersecting)
  },
  { threshold: 0 }
)
routeObserver.observe(route)

// A brief, deterministic signal travels along each arc at the horizon. No idle animation loop.
function drawSky() {
  const canvas = $('#stars'),
    ctx = canvas.getContext('2d')
  if (!ctx) return
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    dpr = Math.min(2, window.devicePixelRatio || 1)
  if (!w || !h) return
  canvas.width = w * dpr
  canvas.height = h * dpr
  ctx.scale(dpr, dpr)
  let seed = 1273
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const stars = Array.from({ length: Math.round((w * h) / 3000) }, () => [
    rand() * w,
    rand() * h,
    rand() * 0.95 + 0.2,
    0.09 + rand() * 0.52,
  ])
  const routes = [
    [0.029, 0.138, 0.214, 85, 161],
    [0.079, 0.238, 0.305, 66, 103],
    [0.783, 0.871, 0.972, 112, 166],
    [0.712, 0.816, 0.916, 54, 104],
  ]
  // Stars above the horizon stay untouched. Only the two small arcs near
  // each edge change, and only while this part of the hero is on screen.
  const band = Math.max(0, h - 212)
  function paint(t, first = false) {
    ctx.save()
    if (!first) {
      ctx.beginPath()
      ctx.rect(0, band, w, h - band)
      ctx.clip()
    }
    ctx.clearRect(0, first ? 0 : band, w, first ? h : h - band)
    for (const [x, y, r, a] of stars) {
      if (!first && y + r < band) continue
      if (x > w * 0.2 && x < w * 0.8 && y < h * 0.8) continue
      ctx.fillStyle = 'rgba(180,213,255,' + a + ')'
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
    if (w < 760) return
    routes.forEach(([a, b, c, base, peak], i) => {
      const x0 = a * w,
        x1 = b * w,
        x2 = c * w
      const y0 = h + 6 - (a > 0.5 ? 22 : 0),
        y2 = h + 6 - (a < 0.5 ? 22 : 0)
      const top = h - peak * (w > 1180 ? 1 : 0.76)
      const line = new Path2D()
      line.moveTo(x0, y0)
      line.quadraticCurveTo(x1, top, x2, y2)
      const time = clamp((t - 0.18 * i) * 1.95, 0, 1)
      const u = i < 2 ? time : 1 - time
      const x = (1 - u) ** 2 * x0 + 2 * (1 - u) * u * x1 + u * u * x2
      const y = (1 - u) ** 2 * y0 + 2 * (1 - u) * u * top + u * u * y2
      const blend = ctx.createLinearGradient(x0, 0, x2, 0)
      blend.addColorStop(0, '#72caff00')
      blend.addColorStop(0.5, i % 2 ? '#66acff54' : '#86cdff75')
      blend.addColorStop(1, '#6998ff00')
      ctx.strokeStyle = blend
      ctx.lineWidth = 0.85
      ctx.stroke(line)
      if (time <= 0 || time >= 1) return
      const aura = ctx.createRadialGradient(x, y, 0, x, y, base * 0.42)
      aura.addColorStop(0, '#ccfaff')
      aura.addColorStop(1, '#58aeff00')
      ctx.strokeStyle = aura
      ctx.lineWidth = 1.5
      ctx.stroke(line)
      ctx.beginPath()
      ctx.arc(x, y, 1.8, 0, Math.PI * 2)
      ctx.fillStyle = '#edffff'
      ctx.shadowColor = '#69d9ff'
      ctx.shadowBlur = 9
      ctx.fill()
      ctx.shadowBlur = 0
    })
  }
  window.cancelAnimationFrame(drawSky.frame)
  if (!canMove() || w < 760 || drawSky.started) {
    paint(1.1, true)
    return
  }
  drawSky.started = true
  const start = performance.now()
  paint(0, true)
  const intro = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) finishIntro()
  })
  function finishIntro() {
    intro.disconnect()
    cancelAnimationFrame(drawSky.frame)
    document.removeEventListener('visibilitychange', finishIntro)
    if (canvas.clientWidth === w && canvas.clientHeight === h) paint(1.1)
    drawSky.finish = null
  }
  drawSky.finish = finishIntro
  intro.observe(canvas)
  document.addEventListener('visibilitychange', finishIntro)
  function animate(t) {
    const progress = (t - start) / 4200
    if (progress >= 1.1 || reduced.matches) {
      finishIntro()
      return
    }
    paint(progress)
    drawSky.frame = requestAnimationFrame(animate)
  }
  drawSky.frame = requestAnimationFrame(animate)
}
new ResizeObserver(() => {
  drawSky.finish?.()
  drawSky()
}).observe($('.sky'))
