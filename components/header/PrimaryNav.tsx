import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react'
import { GlassButtonGroup, GlassButtonGroupItem } from './glass-button-group'
import {
  GlassPopupContext,
  GlassPopupSurface,
  useGlassPopup,
} from '@/components/liquid-glass/glass-popup'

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
  useLayoutEffect(() => {
    const light = ref.current!
    const rail = light.parentElement!.parentElement!
    const target = rail.querySelectorAll<HTMLElement>('.navOption')[index]
    const before = light.getBoundingClientRect()
    const visible = Number(getComputedStyle(light).opacity) > 0.05
    light.getAnimations?.().forEach((a) => a.cancel())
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
      const direction = Math.sign(delta)
      light.animate(
        visible
          ? [
              { transform: 'translateX(' + delta + 'px) scaleX(' + ratio + ')' },
              { transform: 'translateX(' + delta * 0.36 + 'px) scale(1.23,.87)', offset: 0.34 },
              { transform: 'translateX(' + -direction * 3 + 'px) scale(.96,1.05)', offset: 0.7 },
              { transform: 'none' },
            ]
          : [
              { transform: 'scale(.64,.76)' },
              { transform: 'scale(1.06,1.03)', offset: 0.64 },
              { transform: 'none' },
            ],
        { duration: visible ? 440 : 320, easing: 'cubic-bezier(.22,.62,.34,1)' },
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
  const open = phase === 'open'
  const popup = useGlassPopup({ opening: 'stretch', matchWidth: true })
  const root = useRef<HTMLDivElement>(null)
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
    const id = setTimeout(() => setPhase('idle'), 520)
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
      <GlassPopupContext.Provider value={popup}>
        <GlassButtonGroup
          aria-label="KYRONIQ"
          className="primaryTrack bg-[#172841] text-white"
          size="lg"
        >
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
              <GlassButtonGroupItem key={i} asChild {...common} onClick={close}>
                <a href={item.href}>{item.label}</a>
              </GlassButtonGroupItem>
            ) : (
              <GlassButtonGroupItem
                key={i}
                {...common}
                id={'primaryTrigger' + i}
                aria-controls="primaryLinks"
                aria-expanded={open && menu === i}
                onClick={() => (open && menu === i && followed.current !== i ? close() : show(i))}
              >
                {item.label}
              </GlassButtonGroupItem>
            )
          })}
        </GlassButtonGroup>
      </GlassPopupContext.Provider>
      <div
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
        <GlassPopupSurface popup={popup} />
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
