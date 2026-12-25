import { useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  GlassPopupAnchor,
  GlassPopupSurface,
  useGlassPopup,
} from '@/components/liquid-glass/glass-popup'

// Use the original language links for both static and in-page language changes.
export function LanguageMenu({ button }: { button: HTMLButtonElement }) {
  const panel = button.nextElementSibling as HTMLElement
  const [active, setActive] = useState(false)
  useLayoutEffect(() => {
    const list = document.createElement('div')
    list.setAttribute('data-glass-list', '')
    Array.from(panel.querySelectorAll<HTMLElement>('a,button')).forEach((el, i) => {
      el.setAttribute('data-glass-item', '')
      el.style.setProperty('--glass-i', String(i))
      list.append(el)
    })
    panel.append(list)
    button.setAttribute('data-glass-host', '')
    panel.setAttribute('data-glass-popup', '')
    panel.setAttribute('data-glass-skip', '')
    panel.dataset.side = 'bottom'
    let timer = 0,
      exit = 0,
      opened = false
    const prepare = () => {
      clearTimeout(timer)
      setActive(true)
    }
    const retire = () => {
      if (opened) return
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (!opened) setActive(false)
      }, 550)
    }
    const sync = () => {
      const show = button.getAttribute('aria-expanded') === 'true'
      if (show === opened && (show || panel.hasAttribute('data-closed'))) return
      const wasOpen = opened
      opened = show
      clearTimeout(timer)
      clearTimeout(exit)
      panel.inert = !show
      panel.toggleAttribute('data-open', show)
      panel.toggleAttribute('data-closed', !show)
      const closing = !show && wasOpen && !matchMedia('(prefers-reduced-motion: reduce)').matches
      panel.toggleAttribute('data-ending-style', closing)
      if (closing)
        exit = window.setTimeout(
          () => panel.removeAttribute('data-ending-style'),
          panel.hasAttribute('data-glass-off') ? 185 : 500,
        )
      if (show) prepare()
      else retire()
    }
    button.addEventListener('pointerenter', prepare)
    button.addEventListener('focus', prepare)
    button.addEventListener('pointerleave', retire)
    button.addEventListener('blur', retire)
    const observer = new MutationObserver(sync)
    observer.observe(button, { attributes: true, attributeFilter: ['aria-expanded'] })
    const keyboard = (e: KeyboardEvent) => {
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return
      e.preventDefault()
      if (!opened) {
        button.click()
        // The MutationObserver runs after this handler. Remove inert before focusing.
        sync()
      }
      const links = Array.from(list.querySelectorAll('a'))
      const index = links.findIndex((el) => el === document.activeElement)
      const next =
        e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? links.length - 1
            : e.key === 'ArrowDown'
              ? index + 1
              : index <= 0
                ? links.length - 1
                : index - 1
      links[next % links.length]?.focus({ preventScroll: true })
    }
    button.addEventListener('keydown', keyboard)
    panel.addEventListener('keydown', keyboard)
    sync()
    return () => {
      button.removeEventListener('keydown', keyboard)
      panel.removeEventListener('keydown', keyboard)
      observer.disconnect()
      clearTimeout(timer)
      clearTimeout(exit)
      button.removeEventListener('pointerenter', prepare)
      button.removeEventListener('focus', prepare)
      button.removeEventListener('pointerleave', retire)
      button.removeEventListener('blur', retire)
    }
  }, [button, panel])
  // Only an active dropdown needs the kit's two live canvas layers and
  // scroll listeners. Keep the semantic button and links mounted throughout.
  return active ? <MenuGlass button={button} panel={panel} /> : null
}
export function MenuGlass({ button, panel }: { button: HTMLElement; panel: HTMLElement }) {
  const popup = useGlassPopup({ opening: 'stretch' })
  return (
    <>
      {createPortal(<GlassPopupAnchor popup={popup} />, button)}
      {createPortal(<GlassPopupSurface popup={popup} />, panel)}
    </>
  )
}
