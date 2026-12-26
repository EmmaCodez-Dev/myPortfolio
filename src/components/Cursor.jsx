import {useEffect, useRef} from 'react'

// Colour of the word ("View" / "Visit") over photos. It does NOT follow dark / light mode,
// because photos don't change with the theme. Override per photo with
// data-cursor-color="#ffffff" on the element.
const VIEW_TEXT = '#0f1218'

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
        // grows on photos
        let ringScale = 1
        let targetRing = 1
        // colored on links
        let dotScale = 1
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

            // ring size stays the same over links
            targetRing = mode === 'view' ? 2.6 : 1
            targetDot = mode === 'view' ? 0 : mode === 'link' ? 3.5 : 1

            if (next !== text) {
                text = next
                label.current.textContent = next
                label.current.style.opacity = next ? '1' : '0'
            }
            ring.current.style.backgroundColor =
                mode === 'view' ? 'color-mix(in srgb, var(--accent) 12%, transparent)' : 'transparent'

            if (mode === 'view') {
                label.current.style.color = target.dataset.cursorColor || VIEW_TEXT
            }
        }

        const onDown = () => {
            pressed = true
        }
        const onUp = () => {
            pressed = false
        }
        const onLeave = () => show(false)
        const onEnter = () => show(true)

        // Ring trails the dot follows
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

        window.addEventListener('mousemove', onMove, {passive: true})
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
            {/* the ring */}
            <div
                ref={ring}
                aria-hidden
                className="pointer-events-none fixed top-0 left-0 z-[100] h-10 w-10 rounded-full border border-accent/70 opacity-0 transition-[opacity,background-color] duration-300"
            />
            {/* the dot */}
            <div
                ref={dot}
                aria-hidden
                className="pointer-events-none fixed top-0 left-0 z-[100] h-2 w-2 rounded-full bg-accent/90 opacity-0 transition-opacity duration-300"
            />
            {/* Label Section for images*/}
            <span
                ref={label}
                aria-hidden
                className="pointer-events-none fixed top-0 left-0 z-[100] text-xs font-semibold opacity-0 transition-[opacity,color] duration-300"
            />
        </>
    )
}

export default Cursor