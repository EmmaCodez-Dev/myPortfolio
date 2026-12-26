import { useEffect, useMemo, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import useBreakpoint from '../hooks/useBreakpoint'

// time between photo swaps
const CYCLE_MS = 6000
// photo transition
const LEAVE_MS = 900
// cards show in the stack
const VISIBLE = 4
const EASE = [0.22, 1, 0.36, 1]

// Where a card sits depending on its place in the stack (0 = top)
const pose = (rank, spread = 1) => {
    const r = Math.min(rank, VISIBLE - 1)
    return {
        x: r * 24 * spread,
        y: r * -12 * spread,
        z: r * -70 * spread,
        rotate: r * 3.5,
        rotateY: -8,
        scale: 1 - r * 0.045,
        opacity: rank >= VISIBLE ? 0 : 1,
        shade: rank >= VISIBLE ? 0.6 : r * 0.2,
    }
}

// spins a full 360 on the way
const hiddenPose = (rank, spread = 1) => ({
    x: pose(rank, spread).x + 120,
    y: -900,
    z: 0,
    rotate: -30,
    rotateY: -360,
    scale: 1.1,
    opacity: 0,
})

const CardStack = ({
                       images,
                       cycle = false, // if true, photos swap on a loop
                       active = true, // if false, wait off-screen until this turns true
                       introStart = 0.3, // seconds before the first card starts flying in
                       introStep = 0.18, // seconds between one card and the next
                       introDur = 1.6, // how long each fly-in lasts
                       onOpen, // if set, clicking the stack calls onOpen(index of top photo)
                       className = 'flex justify-center py-6 pr-10 lg:justify-end lg:pr-20',
                       cardClass = 'w-[240px] sm:w-[290px] lg:w-[340px]',
                   }) => {
    const n = images.length

    // next/previous buttons for mobile
    const bp = useBreakpoint()
    const spread = bp < 1 ? 0.6 : bp < 3 ? 0.8 : 1
    const leaveX = -Math.round(260 * spread + 40)

    const reduced = useMemo(
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        [],
    )

    const [order, setOrder] = useState(() => images.map((_, i) => i))
    const [leaving, setLeaving] = useState(null)
    const [intro, setIntro] = useState(!reduced)

    // this flying ends once the last card sit on it
    useEffect(() => {
        if (!active || !intro) return
        const timer = setTimeout(
            () => setIntro(false),
            (introStart + (n - 1) * introStep + introDur) * 1000 + 200,
        )
        return () => clearTimeout(timer)
    }, [active, intro, n, introStart, introStep, introDur])

    // top card slides out, then tucks in behind the others
    useEffect(() => {
        if (!cycle || !active || intro || reduced || n < 2) return
        let leaveTimer
        const cycleTimer = setTimeout(() => {
            setLeaving(order[0])
            leaveTimer = setTimeout(() => {
                setOrder((prev) => [...prev.slice(1), prev[0]])
                setLeaving(null)
            }, LEAVE_MS)
        }, CYCLE_MS)
        return () => {
            clearTimeout(cycleTimer)
            clearTimeout(leaveTimer)
        }
    }, [order, cycle, active, intro, reduced, n])

    //3D tilt that follows the mouse
    const mx = useMotionValue(0)
    const my = useMotionValue(0)
    const sx = useSpring(mx, { stiffness: 120, damping: 18 })
    const sy = useSpring(my, { stiffness: 120, damping: 18 })
    const tiltY = useTransform(sx, [-0.5, 0.5], [-10, 10])
    const tiltX = useTransform(sy, [-0.5, 0.5], [8, -8])

    const onMove = (ev) => {
        if (ev.pointerType !== 'mouse') return
        const box = ev.currentTarget.getBoundingClientRect()
        mx.set((ev.clientX - box.left) / box.width - 0.5)
        my.set((ev.clientY - box.top) / box.height - 0.5)
    }
    const onLeave = () => {
        mx.set(0)
        my.set(0)
    }

    const clickable = Boolean(onOpen)
    const open = () => onOpen?.(order[0])

    return (
        /* Stack Wrapper*/
        <div className={className} onPointerMove={onMove} onPointerLeave={onLeave}>
            {/* Tilt Section */}
            <motion.div
                style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1400 }}
                className={`relative aspect-[4/5] ${cardClass} ${clickable ? 'cursor-zoom-in' : ''}`}
                {...(clickable && {
                    role: 'button',
                    tabIndex: 0,
                    'aria-label': 'Enlarge photo',
                    'data-cursor': 'View',
                    'data-cursor-color': images[order[0]].cursorColor,
                    // 'data-cursor-color': '#ffffff',
                    onClick: open,
                    onKeyDown: (ev) => {
                        if (ev.key === 'Enter' || ev.key === ' ') {
                            ev.preventDefault()
                            open()
                        }
                    },
                })}
            >
                {/* Card Section*/}
                {images.map((img, idx) => {
                    const rank = order.indexOf(idx)
                    const p = pose(rank, spread)
                    const isLeaving = leaving === idx

                    const target = isLeaving
                        ? { x: leaveX, y: 20, z: 0, rotate: -14, rotateY: -30, scale: 1, opacity: 1, shade: 0 }
                        : p

                    const introDelay = introStart + (n - 1 - rank) * introStep
                    const transition = intro
                        ? {
                            duration: introDur,
                            delay: introDelay,
                            ease: EASE,
                            opacity: { duration: 0.3, delay: introDelay },
                        }
                        : isLeaving
                            ? { duration: LEAVE_MS / 1000, ease: [0.4, 0, 0.2, 1] }
                            : { duration: 1.3, ease: EASE }

                    const { shade, ...cardTarget } = target
                    const waiting = !active && !reduced

                    return (
                        <motion.figure
                            key={img.src}
                            initial={reduced ? false : hiddenPose(rank, spread)}
                            animate={waiting ? hiddenPose(rank, spread) : cardTarget}
                            transition={transition}
                            style={{ zIndex: isLeaving ? n + 1 : n - rank, transformPerspective: 1200 }}
                            className="shadow-card absolute inset-0 m-0 overflow-hidden rounded-[28px] border border-edge/10 bg-surface"
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                draggable={false}
                                className="h-full w-full select-none object-cover"
                            />
                            {/* Shade Section */}
                            <motion.div
                                aria-hidden
                                className="pointer-events-none absolute inset-0 bg-ink"
                                initial={false}
                                animate={{ opacity: shade }}
                                transition={{ duration: 1.2, ease: EASE }}
                            />
                            data-cursor
                        </motion.figure>
                    )
                })}
            </motion.div>
        </div>
    )
}

export default CardStack
