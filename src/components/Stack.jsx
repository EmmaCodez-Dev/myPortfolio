import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { Code, LayoutTemplate, Smartphone } from 'lucide-react'
import { site } from '../data/site'
import useBreakpoint from '../hooks/useBreakpoint'

const ICONS = { code: Code, layout: LayoutTemplate, phone: Smartphone }
const EASE = [0.22, 1, 0.36, 1]

// Start an animation as soon as the element is nearly on screen (once only)
const IN_VIEW = { once: true, margin: '0px 0px -12% 0px' }

// ---------- Tree sizes (change these to make the branches shorter/taller) ----------
const STEM_H = 'h-14 md:h-20' // line from the "Stack" bubble down to the branches
const BRANCH_H_WIDE = 96 // px: branch line to each card on tablet/laptop
const BRANCH_H_NARROW = 56 // px: branch line on phones

// ---------- Timing (seconds) ----------
const STEM_DELAY = 0.15 // line growing down from "Stack"
const BAR_DELAY = 0.3 // bar spreading sideways
const FIRST_DROP = 0.6 // first card released
const DROP_GAP = 0.6 // time between one card being released and the next

// ---------- Rubber band feel ----------
// Higher stiffness = snappier. Lower damping = more bounces.
const RUBBER = { type: 'spring', stiffness: 110, damping: 7, mass: 1 }

const tween = (reduce, delay, duration) =>
    reduce ? { duration: 0 } : { delay, duration, ease: EASE }

const Branch = ({ item, index, count, wide, gridShown, reduce }) => {
    const ref = useRef(null)
    const ownShown = useInView(ref, IN_VIEW)

    // Tablet/laptop: the three cards are released one after another.
    // Phone: each card is released by itself when it scrolls into view.
    const show = reduce || (wide ? gridShown : ownShown)
    const drop = wide ? FIRST_DROP + index * DROP_GAP : 0
    const branchH = wide ? BRANCH_H_WIDE : BRANCH_H_NARROW

    // y = how far the card hangs from its resting place. It starts held up high, then is let go.
    const y = useMotionValue(-Math.min(branchH - 8, 70))
    // The branch line stretches and shrinks with the card, like a rubber band
    const lineScale = useTransform(y, (val) => Math.max(1 + val / branchH, 0.04))

    // Release: the card falls, overshoots, bounces up and down, then settles in place
    useEffect(() => {
        if (!show) return
        if (reduce) {
            y.set(0)
            return
        }
        const controls = animate(y, 0, { ...RUBBER, delay: drop })
        return () => controls.stop()
    }, [show, reduce, drop, y])

    const Icon = ICONS[item.icon]
    const bar =
        index === 0
            ? 'left-1/2 -right-6 origin-right'
            : index === count - 1
                ? '-left-6 right-1/2 origin-left'
                : 'inset-x-0 origin-center'

    return (
        <div ref={ref} className="flex flex-col">
            {/* Connector Section: sideways bar (tablet+) and the rubber branch line */}
            <div aria-hidden className="relative shrink-0" style={{ height: branchH }}>
                <motion.span
                    className={`absolute top-0 hidden h-px bg-line md:block ${bar}`}
                    initial={{ scaleX: 0 }}
                    animate={show ? { scaleX: 1 } : {}}
                    transition={tween(reduce, BAR_DELAY, 0.5)}
                />
                <motion.span
                    className="absolute left-1/2 top-0 h-full w-px origin-top bg-line"
                    style={{ scaleY: lineScale }}
                    initial={{ opacity: 0 }}
                    animate={show ? { opacity: 1 } : {}}
                    transition={tween(reduce, drop, 0.15)}
                />
                <motion.span
                    className="absolute bottom-0 left-1/2 -ml-[3px] h-1.5 w-1.5 rounded-full bg-accent"
                    style={{ y }}
                    initial={{ scale: 0 }}
                    animate={show ? { scale: 1 } : {}}
                    transition={tween(reduce, drop, 0.2)}
                />
            </div>

            {/* Card Section: hangs from the branch and bounces */}
            <motion.article
                style={{ y }}
                initial={{ opacity: 0 }}
                animate={show ? { opacity: 1 } : {}}
                transition={tween(reduce, drop, 0.2)}
                className="flex-1 rounded-3xl border border-line bg-surface/60 p-6 transition-colors duration-300 hover:border-accent/50 sm:p-7"
            >
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line text-accent">
          <Icon size={22} />
        </span>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight sm:text-2xl">
                    {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-mute">{item.blurb}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                    {item.tools.map((tool) => (
                        <li
                            key={tool}
                            className="rounded-full border border-line px-3 py-1 text-sm text-paper"
                        >
                            {tool}
                        </li>
                    ))}
                </ul>
            </motion.article>
        </div>
    )
}

const Stack = () => {
    const rootRef = useRef(null)
    const gridRef = useRef(null)
    const rootShown = useInView(rootRef, IN_VIEW)
    const gridShown = useInView(gridRef, IN_VIEW)
    const reduce = useReducedMotion()
    const wide = useBreakpoint() >= 2 // tablet and up: three columns

    const show = rootShown || reduce

    return (
        <section
            id="stack"
            className="relative overflow-x-clip border-t border-line py-20 sm:py-28 lg:py-36"
        >
            <div className="mx-auto max-w-6xl px-5 sm:px-6 2xl:max-w-7xl">
                {/* Root Section: the "Stack" bubble and the line under it */}
                <div ref={rootRef} className="flex flex-col items-center">
                    <motion.h2
                        initial={{ opacity: 0, y: -16 }}
                        animate={show ? { opacity: 1, y: 0 } : {}}
                        transition={tween(reduce, 0, 0.6)}
                        className="rounded-full border border-line bg-surface/70 px-8 py-3 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
                    >
                        Stack
                    </motion.h2>
                    <motion.span
                        aria-hidden
                        className={`block w-px origin-top bg-line ${STEM_H}`}
                        initial={{ scaleY: 0 }}
                        animate={show ? { scaleY: 1 } : {}}
                        transition={tween(reduce, STEM_DELAY, 0.4)}
                    />
                </div>

                {/* Branches Section: three columns on tablet+, a single chain on phones */}
                <div ref={gridRef} className="grid gap-x-6 md:grid-cols-3">
                    {site.stack.map((item, i) => (
                        <Branch
                            key={`${item.title}-${wide}`}
                            item={item}
                            index={i}
                            count={site.stack.length}
                            wide={wide}
                            gridShown={gridShown}
                            reduce={reduce}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Stack
