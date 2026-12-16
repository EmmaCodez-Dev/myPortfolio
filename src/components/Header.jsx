import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { site } from '../data/site'
import { scrollToId } from '../lib/scroll'
import useScrollSpy from '../hooks/useScrollSpy'
import useTheme from '../hooks/useTheme'

const IDS = site.nav.map((item) => item.id)
const INTRO_MS = 2600 // how long the compact header shows on first load
const GRACE_MS = 900 // ignore scroll right after the header opens
const BAR_H = 52 // header bar height (the theme island is the same height)
const NAV_ROW_H = 44 // extra row for the links on phones
const GAP = 8 // space between the header and the theme island
const SIDE_ROOM = (BAR_H + GAP + 8) * 2 // room kept free on both sides for the island
const MOBILE_BP = 768 // under this width (phones) the header does not open by itself on load
const EASE = [0.22, 1, 0.36, 1]

const useViewportWidth = () => {
  const [width, setWidth] = useState(() =>
      typeof window === 'undefined' ? 1280 : window.innerWidth,
  )

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return width
}

const Header = () => {
  // Everyone starts as the compact pill (PORTFOLIO + menu button).
  // Laptops/tablets open it after a moment; phones wait until you press the menu.
  // On every screen size, scrolling folds an open header back into the pill.
  const [open, setOpen] = useState(false)
  const vw = useViewportWidth()
  const active = useScrollSpy(IDS)
  const { theme, toggle: toggleTheme } = useTheme()

  // How far down the page you are (0 to 1)
  const { scrollYProgress } = useScroll()
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  const percent = useTransform(
      scrollYProgress,
      (val) => `${Math.round(Math.min(Math.max(val, 0), 1) * 100)}%`,
  )

  const introTimer = useRef(null)
  const graceUntil = useRef(0)
  const lastY = useRef(0)

  // Open after a moment on first load, fold up when the page scrolls
  useEffect(() => {
    lastY.current = window.scrollY

    if (window.innerWidth >= MOBILE_BP) {
      introTimer.current = setTimeout(() => {
        graceUntil.current = performance.now() + GRACE_MS
        introTimer.current = null
        setOpen(true)
      }, INTRO_MS)
    }

    const onScroll = () => {
      const y = window.scrollY
      const moved = Math.abs(y - lastY.current)
      lastY.current = y
      if (moved < 2) return

      if (introTimer.current) {
        clearTimeout(introTimer.current)
        introTimer.current = null
      }
      if (performance.now() < graceUntil.current) return
      setOpen(false)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(introTimer.current)
      introTimer.current = null
    }
  }, [])

  const toggle = () => {
    if (introTimer.current) {
      clearTimeout(introTimer.current)
      introTimer.current = null
    }
    graceUntil.current = performance.now() + GRACE_MS
    setOpen((prev) => !prev)
  }

  const isMobile = vw < MOBILE_BP
  // Leave room at the sides so the theme island always fits next to the header
  const compactW = isMobile ? Math.min(250, vw - SIDE_ROOM) : 270
  const fullW = isMobile ? vw * 0.92 : Math.min(vw - SIDE_ROOM, vw >= 1536 ? 880 : 800)
  const fullH = isMobile ? BAR_H + NAV_ROW_H + 4 : BAR_H
  const hideButton = open && !isMobile // on desktop the links replace the button
  const showPercent = compactW >= 224 // tiny phones: no room for the number

  // Theme island: sits just right of the header. On laptops it slides out as the header
  // widens. On phones it vanishes while the menu is open (the header covers the width).
  const islandHidden = isMobile && open
  const edgeW = isMobile ? compactW : open ? fullW : compactW
  const islandX = edgeW / 2 + GAP
  const isDark = theme === 'dark'

  return (
      <div className="pointer-events-none fixed inset-x-0 top-[max(1rem,env(safe-area-inset-top))] z-50 flex justify-center">
        {/* Main Header: the rounded pill */}
        <motion.header
            initial={{ width: compactW, height: BAR_H, opacity: 0, y: -20 }}
            animate={{
              width: open ? fullW : compactW,
              height: open ? fullH : BAR_H,
              opacity: 1,
              y: 0,
            }}
            transition={{
              width: { duration: 0.8, ease: EASE },
              height: { duration: 0.8, ease: EASE },
              opacity: { duration: 0.5 },
              y: { duration: 0.6, ease: EASE },
            }}
            className="shadow-island pointer-events-auto relative transform-gpu overflow-hidden rounded-[26px] bg-surface/75 backdrop-blur-xl"
        >
          {/* Brand Section: never moves, so it can't flicker */}
          <button
              type="button"
              onClick={() => scrollToId('home')}
              className="absolute left-5 top-0 flex items-center font-display text-sm font-bold tracking-[0.22em] text-paper min-[400px]:tracking-[0.28em]"
              style={{ height: BAR_H }}
          >
            PORTFOLIO
          </button>

          {/* Links Section: always mounted, only fades (no layout changes) */}
          <motion.nav
              aria-label="Main"
              aria-hidden={!open}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: open ? 1 : 0, x: open ? 0 : 14 }}
              transition={open ? { duration: 0.5, delay: 0.25, ease: EASE } : { duration: 0.18 }}
              className={`absolute flex items-center ${
                  isMobile ? 'inset-x-2 bottom-1.5' : 'right-2 top-0'
              } ${open ? '' : 'pointer-events-none'}`}
              style={{ height: isMobile ? NAV_ROW_H : BAR_H }}
          >
            <ul
                className={`flex items-center whitespace-nowrap ${
                    isMobile ? 'w-full justify-between' : 'gap-1'
                }`}
            >
              {site.nav.map(({ id, label }) => {
                const isActive = active === id
                return (
                    <li key={id}>
                      <a
                          href={`#${id}`}
                          tabIndex={open ? 0 : -1}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={(ev) => {
                            ev.preventDefault()
                            scrollToId(id)
                          }}
                          className={`relative block rounded-full px-1.5 py-2 text-[13px] font-medium transition-colors duration-300 min-[380px]:px-2.5 min-[380px]:text-sm md:px-3.5 ${
                              isActive ? 'text-accent' : 'text-mute hover:text-paper'
                          }`}
                      >
                        {label}
                        <span
                            className={`absolute -bottom-px left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition-opacity duration-300 ${
                                isActive ? 'opacity-100' : 'opacity-0'
                            }`}
                        />
                      </a>
                    </li>
                )
              })}
            </ul>
          </motion.nav>

          {/* Menu Button Section: the two icons cross-fade in place */}
          <motion.button
              type="button"
              onClick={toggle}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              tabIndex={hideButton ? -1 : 0}
              animate={{ opacity: hideButton ? 0 : 1, scale: hideButton ? 0.85 : 1 }}
              transition={{ duration: 0.35, ease: EASE }}
              className={`absolute right-1.5 top-1.5 grid h-10 w-10 place-items-center rounded-full border border-line text-paper hover:border-accent/60 hover:text-accent ${
                  hideButton ? 'pointer-events-none' : ''
              }`}
          >
            <motion.span
                className="absolute"
                animate={{ opacity: open ? 0 : 1, rotate: open ? -90 : 0 }}
                transition={{ duration: 0.35, ease: EASE }}
            >
              <Menu size={16} />
            </motion.span>
            <motion.span
                className="absolute"
                animate={{ opacity: open ? 1 : 0, rotate: open ? 0 : 90 }}
                transition={{ duration: 0.35, ease: EASE }}
            >
              <X size={16} />
            </motion.span>
          </motion.button>

          {/* Percentage Section: only in the compact pill, where there is room for it */}
          {showPercent && (
              <motion.span
                  aria-hidden
                  animate={{ opacity: open ? 0 : 1 }}
                  transition={{ duration: open ? 0.15 : 0.4, delay: open ? 0 : 0.3 }}
                  className="pointer-events-none absolute right-[3.25rem] top-0 flex items-center text-xs font-medium tabular-nums text-mute"
                  style={{ height: BAR_H }}
              >
                {percent}
              </motion.span>
          )}

          {/* Progress Outline Section: the rounded edge of the header fills clockwise as you scroll */}
          <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
            <rect
                x="0"
                y="0"
                width="100%"
                height="100%"
                rx="26"
                ry="26"
                fill="none"
                className="stroke-line"
                strokeWidth="2"
            />
            <motion.rect
                x="0"
                y="0"
                width="100%"
                height="100%"
                rx="26"
                ry="26"
                fill="none"
                className="stroke-accent"
                strokeWidth="3"
                style={{ pathLength: fill }}
            />
          </svg>
        </motion.header>

        {/* Theme Island Section: the small cut-out beside the header */}
        <motion.div
            initial={{ x: islandX, y: -20, opacity: 0 }}
            animate={{
              x: islandX,
              y: 0,
              opacity: islandHidden ? 0 : 1,
              scale: islandHidden ? 0.8 : 1,
            }}
            transition={{
              x: { duration: 0.8, ease: EASE },
              y: { duration: 0.6, ease: EASE },
              opacity: islandHidden ? { duration: 0.12 } : { duration: 0.4, delay: isMobile ? 0.4 : 0 },
              scale: islandHidden ? { duration: 0.12 } : { duration: 0.4, delay: isMobile ? 0.4 : 0 },
            }}
            className={`shadow-island absolute left-1/2 top-0 rounded-full border border-line bg-surface/75 backdrop-blur-xl ${
                islandHidden ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
            style={{ width: BAR_H, height: BAR_H }}
        >
          <button
              type="button"
              onClick={toggleTheme}
              tabIndex={islandHidden ? -1 : 0}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="relative grid h-full w-full place-items-center rounded-full text-paper hover:text-accent"
          >
            <motion.span
                className="absolute"
                initial={false}
                animate={{ opacity: isDark ? 1 : 0, rotate: isDark ? 0 : 90, scale: isDark ? 1 : 0.6 }}
                transition={{ duration: 0.4, ease: EASE }}
            >
              <Sun size={18} />
            </motion.span>
            <motion.span
                className="absolute"
                initial={false}
                animate={{ opacity: isDark ? 0 : 1, rotate: isDark ? -90 : 0, scale: isDark ? 0.6 : 1 }}
                transition={{ duration: 0.4, ease: EASE }}
            >
              <Moon size={18} />
            </motion.span>
          </button>
        </motion.div>
      </div>
  )
}

export default Header
