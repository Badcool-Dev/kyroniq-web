import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react'
import { Toolbar, ToolbarButton } from '@ui-sdk/react/toolbar'
import { MenuGlass } from './MenuGlass'

const desktop = matchMedia('(min-width:981px)')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const icons = [
  ['layers', 'workflow', 'brain-circuit', 'cloud', 'bot', 'file-text'],
  ['users', 'building-2', 'clipboard-check', 'calendar-days'],
]

// The native mobile navigation remains the single source of URLs and localized copy.
function readNavigation() {
  const selector = '#navigation > .drop, #navigation > a:not(.smallOnly)'
  return Array.from(document.querySelectorAll<HTMLElement>(selector), (item) => ({
    label: (item.querySelector('.down') || item).textContent!.trim(),
    href: item.getAttribute('href'),
    links: Array.from(item.querySelectorAll('a'), (link) => ({
      label: link.textContent!.trim(),
      href: link.getAttribute('href')!,
      scope: link.dataset.scope,
      dialog: link.getAttribute('aria-haspopup') === 'dialog',
    })),
  }))
}

export function PrimaryNav({ sprite }: { sprite: string }) {
  const [wide, setWide] = useState(desktop.matches)
  useEffect(() => {
    const resize = () => setWide(desktop.matches)
    desktop.addEventListener('change', resize)
    return () => desktop.removeEventListener('change', resize)
  }, [])
  return wide ? <DesktopBar sprite={sprite} /> : null
}

// Start each retarget at the current painted bounds, including mid-spring.
function Reflection({ index }: { index: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const glide = useRef<Animation | null>(null)
  useLayoutEffect(() => {
    const light = ref.current!
    const rail = light.parentElement!.parentElement!
    const target = rail.querySelectorAll<HTMLElement>('.navOption')[index]
    const before = light.getBoundingClientRect()
    const visible = Number(getComputedStyle(light).opacity) > 0.05
    glide.current?.cancel()
    if (!target) {
      light.style.opacity = '0'
      return
    }
    const place = () => {
      light.style.left = target.offsetLeft + 'px'
      light.style.width = target.offsetWidth + 'px'
    }
    place()
    light.style.opacity = '1'
    if (light.animate && !reduced.matches) {
      const after = light.getBoundingClientRect()
      const delta = before.left - after.left + (before.width - after.width) / 2
      const ratio = before.width / (after.width || 1)
      glide.current = light.animate(
        visible
          ? [
              { translate: delta + 'px', scale: ratio + ' 1' },
              { scale: '1.14 .93', offset: 0.38 },
              { translate: '0px', scale: '1 1' },
            ]
          : [{ scale: '.74 .84' }, { scale: '1 1' }],
        { duration: visible ? 380 : 280, easing: 'cubic-bezier(.15,.83,.26,1.08)' },
      )
    }
    const observer = new ResizeObserver(place)
    observer.observe(rail)
    observer.observe(target)
    return () => observer.disconnect()
  }, [index])
  return (
    <span aria-hidden="true" className="navReflection">
      <span ref={ref} />
    </span>
  )
}

function DesktopBar({ sprite }: { sprite: string }) {
  const [items, setItems] = useState(readNavigation)
  const [hot, setHot] = useState(-1)
  const [menu, setMenu] = useState(0)
  const [phase, setPhase] = useState<'open' | 'ending' | 'idle'>('idle')
  const [swap, setSwap] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const open = phase === 'open'
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [panel, setPanel] = useState<HTMLDivElement | null>(null)
  // Measure the actual pill, even after a locale switch or a font load.
  useLayoutEffect(() => {
    const trigger = root.current!.querySelectorAll<HTMLElement>('.navOption')[menu]
    if (!trigger || !panel) return
    const position = () => {
      const centre = trigger.offsetLeft + trigger.offsetWidth / 2
      panel.style.setProperty('--pin', centre + 'px')
    }
    position()
    setAnchor(trigger)
    const observer = new ResizeObserver(position)
    observer.observe(root.current!)
    observer.observe(trigger)
    return () => observer.disconnect()
  }, [menu, panel, items])
  const timer = useRef(0)
  const followed = useRef(-1)
  const focusAt = useRef<number | null>(null)
  const list = useRef<HTMLDivElement>(null)
  const previousHeight = useRef(0)
  const resize = useRef<Animation | null>(null)
  const stay = () => clearTimeout(timer.current)
  function close() {
    stay()
    followed.current = -1
    setPhase((p) => (p === 'idle' || reduced.matches ? 'idle' : 'ending'))
  }
  function show(index: number, hover = false) {
    stay()
    followed.current = hover ? index : -1
    const changing = open && menu !== index
    if (changing) previousHeight.current = list.current!.offsetHeight
    if (changing || !open) setSwap(changing)
    setMenu(index)
    setPhase('open')
  }
  useLayoutEffect(() => {
    const el = root.current!
    const nav = el.closest('nav')!
    nav.dataset.enhanced = ''
    const reset = () => {
      close()
      setHot(-1)
    }
    const read = () => {
      reset()
      setItems(readNavigation())
    }
    const away = (event: Event) => {
      if (!el.contains(event.target as Node)) reset()
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('focusin', away)
    document.addEventListener('localechange', read)
    window.addEventListener('blur', reset)
    return () => {
      stay()
      delete nav.dataset.enhanced
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('focusin', away)
      document.removeEventListener('localechange', read)
      window.removeEventListener('blur', reset)
    }
  }, [])
  useEffect(() => {
    if (phase !== 'ending') return
    const fallback = list.current?.parentElement?.hasAttribute('data-glass-off')
    const id = setTimeout(() => setPhase('idle'), fallback ? 185 : 500)
    return () => clearTimeout(id)
  }, [phase])
  // Only resize an already-open panel. The kit owns opening and closing.
  useLayoutEffect(() => {
    const grid = list.current!
    const from = previousHeight.current
    previousHeight.current = 0
    resize.current?.cancel()
    if (!open || !from || !grid.animate || reduced.matches) return
    const to = grid.offsetHeight
    if (from !== to)
      resize.current = grid.animate([{ height: from + 'px' }, { height: to + 'px' }], {
        duration: 340,
        easing: 'cubic-bezier(.22,.74,.18,1)',
      })
  }, [menu, open])
  function focusLink(i: number) {
    const links = root.current!.querySelectorAll<HTMLAnchorElement>('#primaryLinks a')
    links[(i + links.length) % links.length]?.focus({ preventScroll: true })
  }
  useLayoutEffect(() => {
    if (open && focusAt.current !== null) focusLink(focusAt.current)
    focusAt.current = null
  }, [open, menu])
  function key(event: KeyboardEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement
    if (event.key === 'Escape' && open) {
      event.preventDefault()
      close()
      root.current!.querySelectorAll<HTMLElement>('.navOption')[menu].focus()
      return
    }
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
    if (!step) return
    const index = Number(target.dataset.index)
    if (target.closest('#primaryLinks')) {
      event.preventDefault()
      focusLink(index + step)
    } else if (items[index]?.links.length) {
      event.preventDefault()
      const first = step > 0 ? 0 : -1
      stay()
      if (open && menu === index) focusLink(first)
      else {
        focusAt.current = first
        show(index)
      }
    }
  }
  return (
    <div
      ref={root}
      className="primaryBar"
      onKeyDownCapture={key}
      onPointerLeave={(e) => {
        if (e.pointerType === 'touch' || root.current?.querySelector('#primaryLinks :focus-visible'))
          return
        setHot(-1)
        stay()
        timer.current = window.setTimeout(close, 240)
      }}
    >
      <Toolbar loop aria-label="KYRONIQ" className="primaryTrack">
        <Reflection index={hot >= 0 ? hot : open ? menu : -1} />
        {items.map((item, i) => {
          const common = {
            'data-index': i,
            className: 'navOption',
            onPointerEnter: (e: React.PointerEvent) => {
              if (e.pointerType === 'touch') return
              stay()
              setHot(i)
              if (!open) return
              if (item.href) timer.current = window.setTimeout(close, 160)
              else if (i !== menu) show(i, true)
            },
            onFocus: (e: React.FocusEvent) => {
              if (!e.target.matches(':focus-visible')) return
              setHot(i)
              if (open && i !== menu) item.href ? close() : show(i)
            },
          }
          return item.href ? (
            <ToolbarButton key={i} render={<a href={item.href} />} {...common} onClick={close}>
              {item.label}
            </ToolbarButton>
          ) : (
            <ToolbarButton
              key={i}
              {...common}
              id={'primaryTrigger' + i}
              data-glass-host=""
              aria-controls="primaryLinks"
              aria-expanded={open && menu === i}
              onClick={() => (open && menu === i && followed.current !== i ? close() : show(i))}
            >
              {item.label}
            </ToolbarButton>
          )
        })}
      </Toolbar>

      <div
        ref={setPanel}
        id="primaryLinks"
        role="group"
        aria-labelledby={'primaryTrigger' + menu}
        data-glass-popup=""
        data-glass-skip=""
        data-side="bottom"
        data-open={open ? '' : undefined}
        data-closed={open ? undefined : ''}
        data-ending-style={phase === 'ending' ? '' : undefined}
        inert={!open}
        onPointerEnter={() => {
          stay()
          setHot(-1)
        }}
      >
        {anchor && panel && <MenuGlass button={anchor} panel={panel} />}
        <div ref={list} data-glass-list="">
          {items[menu].links.map((link, i) => (
            <a
              key={menu + '-' + i}
              href={link.href}
              data-scope={link.scope}
              aria-haspopup={link.dialog ? 'dialog' : undefined}
              onClick={close}
              data-index={i}
              data-glass-item=""
              style={{ '--glass-i': i } as CSSProperties}
            >
              <span className={swap ? 'navSwap' : ''}>
                <svg aria-hidden="true">
                  <use href={sprite + '#i-' + icons[menu][i]} />
                </svg>
                {link.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
