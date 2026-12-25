// A small, interruptible landing correction after manual scrolling.
// Never trap the wheel, replace a swipe, or take ownership of anchor navigation.
;(() => {
  const sections = all(
    'main>section:is(#integrations,#workflow,#solutions,#platform,#trust,#technical,#company,.end)'
  )
  const header = $('header')
  let armed = false,
    contact = false,
    timer = 0,
    frame = 0,
    startY = 0,
    lastInput = 0
  let sample = window.scrollY,
    prior = sample,
    sampledAt = -Infinity
  const clear = () => {
    armed = false
    clearTimeout(timer)
    cancelAnimationFrame(frame)
    frame = 0
  }
  const unavailable = () =>
    !canMove() ||
    document.hidden ||
    document.querySelector('dialog[open]') ||
    document.activeElement?.matches('input,textarea,select,[contenteditable=true]') ||
    (window.visualViewport?.scale || 1) !== 1
  function arm(e) {
    if (
      e.ctrlKey ||
      e.defaultPrevented ||
      unavailable() ||
      e.target.closest?.('dialog,[role=spinbutton],input,select,textarea') ||
      (e.type === 'wheel' && Math.abs(e.deltaX) >= Math.abs(e.deltaY))
    ) {
      clear()
      return
    }
    const now = performance.now()
    // The compositor can apply a wheel delta before dispatching its passive
    // event. Recover the pre-scroll position in either order of delivery.
    if (!armed || now - lastInput > 380) {
      startY = window.scrollY === sample && now - sampledAt < 55 ? prior : sample
    }
    lastInput = now
    cancelAnimationFrame(frame)
    frame = 0
    armed = true
    wait()
  }
  function wait() {
    clearTimeout(timer)
    if (armed && !contact) timer = setTimeout(land, 155)
  }
  // Size the landing zone from content, excluding the decorative padding.
  // If a section is taller than the viewport, keep its controls and result together.
  const desk = matchMedia('(min-width:981px)')
  const targets = {
    workflow: '.example',
    platform: '.tour',
    solutions: '#teams,.landscape',
    trust: '#trustNav,#securityPanel,#deploymentPanel .split9,#modelPanel .split9',
    technical: '#guideGroups,#guideList',
  }
  function box(nodes) {
    const rs = Array.from(nodes, (n) => n.getBoundingClientRect()).filter((r) => r.height > 0)
    return rs.length
      ? { top: Math.min(...rs.map((r) => r.top)), bottom: Math.max(...rs.map((r) => r.bottom)) }
      : null
  }
  function bounds(s, space, active = false) {
    const wrap = s.querySelector(':scope > .section') || s
    const style = getComputedStyle(wrap),
      r = wrap.getBoundingClientRect()
    let area = {
      top: r.top + parseFloat(style.paddingTop),
      bottom: r.bottom - parseFloat(style.paddingBottom),
    }
    if (!desk.matches || !targets[s.id]) return area
    if (area.bottom - area.top > space - 24) {
      // Preserve the headline on short laptop screens. A few extra pixels
      // can come from the small eyebrow above the headline instead.
      const title = s.querySelector('h2')
      if (title && !active && s.id !== 'workflow') {
        const top = title.getBoundingClientRect().top
        if (area.bottom - top <= space - 22) return { top, bottom: area.bottom }
      }
      const work = box(s.querySelectorAll(targets[s.id]))
      if (work && active) {
        if (s.id === 'trust' && work.bottom - work.top > space - 16) {
          return (
            box(s.querySelectorAll('#securityPanel,#deploymentPanel .split9,#modelPanel .split9')) ||
            work
          )
        }
        return work
      }
    }
    return area
  }
  function resting(s, active = false) {
    const head = header.getBoundingClientRect().bottom
    const space = innerHeight - head
    const area = bounds(s, space, active)
    const margin = desk.matches
      ? clamp((space - area.bottom + area.top) / 2, 12, Math.min(space * 0.17, 132))
      : 32
    return { delta: area.top - head - margin, area, head }
  }
  function offsets() {
    if (!desk.matches) return
    const base = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    const updates = []
    for (const s of sections) {
      if (!targets[s.id] && s.id !== 'company') continue
      const gap = s.getBoundingClientRect().top - resting(s).delta
      const offset = Math.round(gap - base) + 'px'
      if (s.style.getPropertyValue('--offset') !== offset) updates.push([s, offset])
    }
    // Finish all layout reads before invalidating styles for the next paint.
    for (const [s, offset] of updates) s.style.setProperty('--offset', offset)
  }
  const observer = new ResizeObserver(offsets)
  ;[header, ...sections].forEach((node) => observer.observe(node))
  window.addEventListener('resize', offsets, { passive: true })
  offsets()
  // Recalculate before native hash navigation when the link changes the
  // selected panel. A wheel, touch or key cancels any in-progress correction.
  let fitTimer
  function frameAction(e) {
    if (!desk.matches || unavailable() || e.defaultPrevented) return
    const el = e.target.closest(
      '#scenarios,#teams,#scope,#moduleChoices,#prevModule,#nextModule,#trustNav,#traceNav,#securityQuestions,#priorities,#policies,#guideGroups,#deployExample,#flow'
    )
    if (!el) return
    const section = el.closest('main > section')
    if (!section) return
    clearTimeout(fitTimer)
    fitTimer = setTimeout(
      () => {
        if (!desk.matches || unavailable() || contact || armed || !el.isConnected) return
        const { area, head } = resting(section, true)
        const top = head + 10, bottom = innerHeight - 12
        if (area.bottom - area.top > bottom - top) return
        // Reveal only the obscured edge. Never recenter a section on a click.
        const shift = area.top < top ? area.top - top : Math.max(0, area.bottom - bottom)
        if (Math.abs(shift) > 3 && Math.abs(shift) <= Math.min(140, innerHeight * 0.18)) glideTo(shift)
      },
      el.matches('#moduleChoices,#securityQuestions') ? 440 : 95
    )
  }
  document.addEventListener('decision', () => frameAction({ target: $('#flow') }))
  document.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="#"]')) offsets()
    else frameAction(e)
  })
  for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown', 'hashchange', 'blur'])
    window.addEventListener(type, () => clearTimeout(fitTimer), { passive: true })
  function land() {
    if (!armed || contact) return
    armed = false
    const y = window.scrollY,
      travel = y - startY
    if (unavailable() || Math.abs(travel) < 32 || y < 5 || performance.now() - lastInput > 1650) return
    const head = header.getBoundingClientRect().bottom
    const space = innerHeight - head
    if (space < 290) return
    const radius = desk.matches ? clamp(space * 0.06, 22, 46) : 18
    let shift = Infinity
    for (const section of sections) {
      const rect = section.getBoundingClientRect()
      if (rect.bottom < head || rect.top > innerHeight) continue
      const delta = resting(section).delta
      if (Math.abs(delta) > radius || Math.abs(delta) >= Math.abs(shift)) continue
      // Only settle in the direction of travel. An overshoot should never
      // reverse a wheel gesture, even when it ends close to a section.
      if (travel * delta < 0) continue
      shift = delta
    }
    if (!Number.isFinite(shift) || Math.abs(shift) < 2) return
    glideTo(shift)
  }
  function glideTo(shift) {
    cancelAnimationFrame(frame)
    const y = window.scrollY
    const start = performance.now(),
      duration = Math.min(570, 290 + Math.abs(shift) * 1.85)
    let previous = y
    function move(now) {
      if (unavailable() || Math.abs(window.scrollY - previous) > 2) {
        clear()
        return
      }
      const t = clamp((now - start) / duration, 0, 1)
      const ease = t * t * t * (10 + t * (-15 + 6 * t))
      window.scrollTo({ top: y + shift * ease, behavior: 'instant' })
      previous = window.scrollY
      if (t < 1) frame = requestAnimationFrame(move)
      else frame = 0
    }
    frame = requestAnimationFrame(move)
  }
  const passive = { passive: true }
  window.addEventListener('wheel', arm, passive)
  window.addEventListener(
    'touchstart',
    () => {
      clear()
      contact = true
    },
    passive
  )
  window.addEventListener('touchmove', arm, passive)
  window.addEventListener(
    'touchend',
    (e) => {
      contact = e.touches.length > 0
      wait()
    },
    passive
  )
  window.addEventListener(
    'touchcancel',
    () => {
      contact = false
      clear()
    },
    passive
  )
  window.addEventListener(
    'scroll',
    () => {
      prior = sample
      sample = window.scrollY
      sampledAt = performance.now()
      if (armed) wait()
    },
    passive
  )
  for (const name of ['keydown', 'pointerdown', 'hashchange', 'resize', 'blur', 'pagehide', 'click'])
    window.addEventListener(name, clear, passive)
  // Keep the same section in view when preceding translations reflow.
  let reading = null,
    restoreFrame = 0
  // A fragment can resolve before the translated accordions above it have mounted.
  // Only watch for initial layout changes. Never fight user input or history restore.
  const entry = document.getElementById(location.hash.slice(1))
  let initial = entry?.closest('main > section') && entry.matches('section,.anchor9')
    && performance.getEntriesByType('navigation')[0]?.type === 'navigate'
  if (initial) window.addEventListener('load', () => {
    if (!initial) return
    const layout = new ResizeObserver(alignEntry)
    function alignEntry() {
      if (!initial || document.querySelector('dialog[open]')) return
      const top = entry.getBoundingClientRect().top
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const margin = parseFloat(getComputedStyle(entry).scrollMarginTop) || 0
      const delta = top - padding - margin
      if (Math.abs(delta) > 2) window.scrollBy({top: delta, behavior: 'instant'})
    }
    layout.observe(document.body)
    for (const section of sections) {
      if (section.contains(entry)) break
      layout.observe(section)
    }
    setTimeout(() => layout.disconnect(), 2400)
  }, {once:true})
  function cancelRestore() {
    initial = false
    reading = null
    cancelAnimationFrame(restoreFrame)
  }
  for (const name of ['wheel', 'touchstart', 'keydown', 'pointerdown', 'hashchange', 'resize'])
    window.addEventListener(name, cancelRestore, passive)
  document.addEventListener(
    'click',
    (e) => {
      if (!e.target.closest('#locales a')) return
      const y = (innerHeight + header.getBoundingClientRect().bottom) / 2
      const section = sections.find((el) => {
        const r = el.getBoundingClientRect()
        return r.top <= y && r.bottom > y
      })
      if (section)
        reading = {
          section,
          top: section.getBoundingClientRect().top,
          aligned: desk.matches && Math.abs(resting(section).delta) < 64,
        }
    },
    true
  )
  document.addEventListener('localechange', () => {
    clear()
    if (!reading) return
    const { section, top, aligned } = reading
    reading = null
    // The accordions mount again with translated copy. Let their measured
    // heights settle before releasing the anchor, or yield on the next input.
    const until = performance.now() + 520
    function restore(now) {
      const shift = aligned ? resting(section).delta : section.getBoundingClientRect().top - top
      if (Math.abs(shift) > 1) window.scrollBy({ top: shift, behavior: 'instant' })
      if (now < until) restoreFrame = requestAnimationFrame(restore)
    }
    restoreFrame = requestAnimationFrame(restore)
  })
  reduced.addEventListener('change', clear)
})()
