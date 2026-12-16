import { useEffect, useRef } from 'react'

// Custom cursor. Only runs where there is a real mouse; phones and tablets keep touch behaviour.
// - Over normal areas: a small dot with a ring trailing behind it.
// - Over links/buttons: the ring keeps its size, the dot swells to fill most of it (with a gap).
// - Over the hero photo: the ring grows and shows the word "View".
const Cursor = () => {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let rx = x
    let ry = y
    let ringScale = 1 // grows only over photos
    let targetRing = 1
    let dotScale = 1 // swells over links
    let targetDot = 1
    let pressed = false
    let shown = false
    let text = ''
    let raf

    const show = (on) => {
      shown = on
      const opacity = on ? '1' : '0'
      dot.current.style.opacity = opacity
      ring.current.style.opacity = opacity
    }

    const onMove = (ev) => {
      x = ev.clientX
      y = ev.clientY
      if (!shown) {
        rx = x
        ry = y
        show(true)
      }

      const target =
        ev.target instanceof Element
          ? ev.target.closest('a,button,[role="button"],[data-cursor]')
          : null
      const next = target?.dataset?.cursor || ''
      const mode = next ? 'view' : target ? 'link' : 'idle'

      targetRing = mode === 'view' ? 2.6 : 1 // ring size stays the same over links
      targetDot = mode === 'view' ? 0 : mode === 'link' ? 3.5 : 1 // dot fills the ring, leaving a gap

      if (next !== text) {
        text = next
        label.current.textContent = next
        label.current.style.opacity = next ? '1' : '0'
      }
      ring.current.style.backgroundColor =
        mode === 'view' ? 'color-mix(in srgb, var(--accent) 12%, transparent)' : 'transparent'
    }

    const onDown = () => {
      pressed = true
    }
    const onUp = () => {
      pressed = false
    }
    const onLeave = () => show(false)
    const onEnter = () => show(true)

    // Ring trails behind the pointer; dot follows it exactly
    const loop = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      const press = pressed ? 0.85 : 1
      ringScale += (targetRing * press - ringScale) * 0.18
      dotScale += (targetDot * press - dotScale) * 0.2

      dot.current.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${dotScale})`
      ring.current.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%) scale(${ringScale})`
      label.current.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return (
    <>
      {/* Ring Section */}
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-10 w-10 rounded-full border border-accent/70 opacity-0 transition-[opacity,background-color] duration-300"
      />
      {/* Dot Section */}
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-accent/90 opacity-0 transition-opacity duration-300"
      />
      {/* Label Section: the word shown over the hero photo */}
      <span
        ref={label}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] text-xs font-semibold text-paper opacity-0 transition-opacity duration-300"
      />
    </>
  )
}

export default Cursor
