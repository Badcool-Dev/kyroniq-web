// The canvas is a still illustration. Only the small lights and sunrise move.
// Each light follows the same cubic curve used to draw its strand.
;(() => {
  const sky = $('.sky')
  const canvas = $('#stars')
  const context = canvas.getContext('2d')
  if (!context) return

  const toggle = $('.skyToggle')
  const sunrise = $('.sunrise')
  const animations = []
  let visible = false
  let paused = false

  function syncMotion() {
    const running =
      visible &&
      !document.hidden &&
      !paused &&
      !reduced.matches &&
      !document.querySelector('dialog[open]')
    for (const animation of animations) {
      if (running) animation.play()
      else animation.pause()
    }
    toggle.hidden = reduced.matches || !animations.length
    toggle.title = paused ? copy.playSky : copy.pauseSky
    toggle.setAttribute('aria-label', toggle.title)
    toggle.querySelector('use').setAttribute('href', paused ? '#play' : '#pause')
  }

  function stars(width, height) {
    // A repeatable distribution keeps the sky stable as the layout settles.
    let seed = 1273
    const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    const count = Math.min(1150, (width * height) / 1450)
    for (let i = 0; i < count; i++) {
      const x = random() * width
      const y = random() * height
      const intensity = random() ** 3
      const edge = Math.abs(x / width - 0.5)
      const outer = edge > (width < 850 ? 0.46 : 0.34)
      const opacity = !outer && y < height - 76 ? 0.13 : 0.86
      context.fillStyle = 'rgba(184,221,255,' + opacity * (0.17 + intensity * 0.82) + ')'
      context.beginPath()
      context.arc(x, y, 0.35 + intensity * 0.85, 0, Math.PI * 2)
      context.fill()
      if (intensity > 0.955 && outer) {
        const glow = context.createRadialGradient(x, y, 0, x, y, 7)
        glow.addColorStop(0, '#9ccaff80')
        glow.addColorStop(0.35, '#5d9eff40')
        glow.addColorStop(1, '#397aff00')
        context.fillStyle = glow
        context.fillRect(x - 9, y - 9, 18, 18)
        context.fillStyle = '#d7efff85'
        context.fillRect(x - 0.35, y - 3.5, 0.7, 7)
        context.fillRect(x - 3.5, y - 0.35, 7, 0.7)
      }
    }
  }

  function light([ax, ay, bx, by, cx, cy, dx, dy], color, duration, phase) {
    const node = document.createElement('span')
    node.className = 'skySignal'
    node.style.color = color
    sky.append(node)
    // Sample the position and tangent once. The browser interpolates the
    // resulting transforms, so movement never requires repainting the canvas.
    const frames = Array.from({ length: 49 }, (_, i) => {
      const t = i / 48,
        u = 1 - t
      const x = u ** 3 * ax + 3 * u * u * t * bx + 3 * u * t * t * cx + t ** 3 * dx
      const y = u ** 3 * ay + 3 * u * u * t * by + 3 * u * t * t * cy + t ** 3 * dy
      const vx = u * u * (bx - ax) + 2 * u * t * (cx - bx) + t * t * (dx - cx)
      const vy = u * u * (by - ay) + 2 * u * t * (cy - by) + t * t * (dy - cy)
      const angle = Math.atan2(vy, vx)
      return {
        transform: 'translate(' + x + 'px,' + y + 'px) translateX(-100%) rotate(' + angle + 'rad)',
        opacity: Math.min(1, t * 6, (1 - t) * 9),
      }
    })
    animations.push(node.animate(frames, { duration, delay: -phase * duration, iterations: Infinity }))
  }

  function drawStrands(width, height, horizon, right, motion) {
    const small = width < 850
    const side = right ? -1 : 1
    const origin = right ? width : 0
    const tone = right ? '#838aff' : '#4fbaff'
    const edge = Math.max(width, 1230)
    // Bend closer to the edges on laptops to clear the integration labels.
    const spread = small ? 1 : Math.min(1, (width - 840) / 650)
    const x = (ratio) => origin + side * width * ratio
    const gradient = context.createLinearGradient(origin, 0, origin + side * width * 0.38, 0)
    gradient.addColorStop(0, right ? '#976dff' : '#3682ff')
    gradient.addColorStop(0.45, tone)
    gradient.addColorStop(0.83, '#63bbff')
    gradient.addColorStop(1, '#a9ecff00')
    context.strokeStyle = gradient
    const count = small ? 12 : 26
    const bend = small ? 50 : Math.min(height * 0.5, width * 0.21) * (0.66 + 0.34 * spread)
    for (let i = 0; i <= count; i++) {
      const f = i / count
      const primary = i === 2 || i === count - 3
      const endX = width * (0.37 - f * 0.08)
      const endY = horizon + (0.25 * (width / 2 - endX) ** 2) / edge
      const startY = small ? height - 79 + f * 59 : height * (0.16 + f * 0.53 + (right ? 0.075 : 0))
      const controlY = endY - bend * (1.1 - f * 1.35)
      const lastY = endY - bend * (0.06 + f * 0.59)
      const curve = [
        x(-0.045),
        startY,
        x(0.035 + 0.055 * spread),
        controlY,
        x(0.045 + spread * (0.06 + f * 0.08)),
        lastY,
        origin + side * endX,
        endY,
      ]
      context.beginPath()
      context.moveTo(curve[0], curve[1])
      context.bezierCurveTo(...curve.slice(2))
      context.globalAlpha = primary ? 0.79 : 0.16 + 0.14 * Math.sin(f * 9) ** 2
      context.lineWidth = primary ? 1.15 : 0.65
      context.stroke()
      if (primary) {
        context.globalAlpha = 0.1
        context.lineWidth = 6
        context.stroke()
        if (motion && (!small || i === 2)) {
          light(
            curve,
            tone,
            (i === 2 ? 4800 : 6200) + (right ? 950 : 0),
            (i === 2 ? 0.32 : 0.83) + (right ? 0.31 : 0)
          )
        }
      }
    }
    context.globalAlpha = 1
  }

  function paint() {
    const width = sky.clientWidth,
      height = sky.clientHeight
    if (!width || !height) return
    const horizon = height - parseFloat(getComputedStyle(sunrise).bottom)
    for (const animation of animations) animation.cancel()
    animations.length = 0
    sky.querySelectorAll('.skySignal').forEach((node) => node.remove())

    const scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3200000 / (width * height)))
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    context.setTransform(scale, 0, 0, scale, 0, 0)
    const motion = !reduced.matches && typeof sunrise.animate === 'function'
    stars(width, height)
    drawStrands(width, height, horizon, false, motion)
    drawStrands(width, height, horizon, true, motion)
    if (motion) {
      animations.push(
        sunrise.animate(
          [
            { transform: 'translateX(-11%) scaleX(.8)', opacity: 0.52 },
            { transform: 'translateX(0) scaleX(1.12)', opacity: 1 },
            { transform: 'translateX(11%) scaleX(.96)', opacity: 0.72 },
          ],
          { duration: 7900, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }
        )
      )
    }
    syncMotion()
  }

  toggle.addEventListener('click', () => {
    paused = !paused
    syncMotion()
  })
  document.addEventListener('localechange', syncMotion)
  document.addEventListener('visibilitychange', syncMotion)
  reduced.addEventListener('change', paint)
  const dialogs = new MutationObserver(syncMotion)
  for (const dialog of document.querySelectorAll('dialog'))
    dialogs.observe(dialog, { attributes: true, attributeFilter: ['open'] })
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncMotion()
  }).observe(sky)
  new ResizeObserver(paint).observe(sky)
})()
