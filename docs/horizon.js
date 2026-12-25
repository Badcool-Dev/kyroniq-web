// The Earth and its light share the same coordinates. The sky is painted only
// when its size changes. Pausing the CSS orbit preserves its exact phase.
;(() => {
  const intro = $('.intro')
  const stars = $('#stars')
  const toggle = $('.skyToggle')
  let visible = false
  let paused = false

  function syncMotion() {
    const running = visible && !paused && !reduced.matches &&
      !document.hidden && !document.querySelector('dialog[open]')
    intro.toggleAttribute('data-daylight', running)
    toggle.hidden = reduced.matches
    toggle.title = paused ? copy.playSky : copy.pauseSky
    toggle.setAttribute('aria-label', toggle.title)
    toggle.querySelector('use').setAttribute('href', paused ? '#play' : '#pause')
  }

  // A sparse, deterministic field stops the sky from sparkling on resize.
  // Leave the central column clear for text, even when a translation wraps.
  function paintStars() {
    const width = stars.clientWidth
    const height = stars.clientHeight
    const ctx = stars.getContext('2d')
    if (!ctx || !width || !height) return
    const scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2000000 / (width * height)))
    stars.width = Math.round(width * scale)
    stars.height = Math.round(height * scale)
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    ctx.fillStyle = '#c9e6ff'
    let seed = 1273
    const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    const count = Math.min(520, (width * height) / 2550)
    for (let i = 0; i < count; i++) {
      const x = random(), y = random(), intensity = random() ** 3
      const edge = Math.min(1, Math.max(0, (Math.abs(x - .5) - .18) * 4))
      ctx.globalAlpha = (.12 + .56 * intensity) * edge
      ctx.beginPath()
      ctx.arc(x * width, y * height, .36 + intensity * .62, 0, 2 * Math.PI)
      ctx.fill()
    }
  }

  toggle.addEventListener('click', () => {
    paused = !paused
    syncMotion()
  })
  document.addEventListener('localechange', syncMotion)
  document.addEventListener('visibilitychange', syncMotion)
  reduced.addEventListener('change', syncMotion)
  const dialogs = new MutationObserver(syncMotion)
  for (const dialog of document.querySelectorAll('dialog'))
    dialogs.observe(dialog, { attributes: true, attributeFilter: ['open'] })
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncMotion()
  }).observe(intro)
  new ResizeObserver(paintStars).observe(stars)
  syncMotion()
})()
