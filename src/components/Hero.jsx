import {useEffect, useLayoutEffect, useRef, useState} from 'react'
import {animate, useReducedMotion} from 'framer-motion'
import {Download} from 'lucide-react'
import {gsap} from '../lib/gsap'
import {scrollToId} from '../lib/scroll'
import {site} from '../data/site'
import useTypewriter from '../hooks/useTypewriter'
import CardStack from './CardStack'
import Lightbox from './Lightbox'


const RING_SECONDS = 4.6
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const easeOut = (x) => 1 - Math.pow(1 - x, 3)
const easeInBack = (x) => 2.9 * x * x * x - 1.9 * x * x
const lerp = (a, b, x) => a + (b - a) * x
const clamp01 = (x) => Math.min(1, Math.max(0, x))

// Change only these two numbers to resize the whole cue (in px)
const RING_W = 35
const RING_H = 60
const EDGE = 1.25
const RING_R = RING_W / 2 - EDGE // full radius, so the ends are always fully round
const CX = RING_W / 2
const BOTTOM = RING_H - EDGE
const RING_PATH = `M${CX} ${BOTTOM} A${RING_R} ${RING_R} 0 0 1 ${EDGE} ${BOTTOM - RING_R} V${EDGE + RING_R} A${RING_R} ${RING_R} 0 0 1 ${CX} ${EDGE} A${RING_R} ${RING_R} 0 0 1 ${RING_W - EDGE} ${EDGE + RING_R} V${BOTTOM - RING_R} A${RING_R} ${RING_R} 0 0 1 ${CX} ${BOTTOM} Z`

// Returns [start, end] of the visible part of the ring, as 0..1 around the circle
const ringWindow = (t) => {
    if (t < 0.2) return [0, 1] // full ring
    if (t < 0.44) return [easeInOut((t - 0.2) / 0.24), 1] // erase: the start edge travels round to the end
    if (t < 0.48) return [0, 0] // clear
    if (t < 0.72) return [0, easeInOut((t - 0.48) / 0.24)] // draw: the end edge travels round from the start
    return [0, 1]
}

const ARROW_LEN = 12.8
const ARROW_NUDGE = 8
const ARROW_TOP = RING_H / 2 + ARROW_NUDGE - ARROW_LEN / 2
const ARROW_TIP = ARROW_TOP + ARROW_LEN
const ARROW_WING = ARROW_LEN / 2
const BOUNCE = 5
const REST = {tail: ARROW_TOP, lead: ARROW_TIP, wing: 1}

const arrowState = (t) => {
    if (t < 0.08) return REST
    if (t < 0.3) {
        const p = (t - 0.08) / 0.22
        return {
            lead: lerp(ARROW_TIP, BOTTOM + ARROW_LEN + 4, easeInBack(clamp01(p / 0.85))),
            tail: lerp(ARROW_TOP, BOTTOM + 4, easeInBack(clamp01((p - 0.15) / 0.85))),
            wing: 1,
        }
    }
    if (t < 0.72) return null
    if (t < 0.84) {
        const p = (t - 0.72) / 0.12
        return {
            lead: lerp(-4, ARROW_TIP, easeOut(clamp01(p / 0.8))),
            tail: lerp(-4 - ARROW_LEN, ARROW_TOP, easeOut(clamp01((p - 0.2) / 0.8))),
            wing: 0,
        }
    }
    if (t < 0.88) return {tail: ARROW_TOP, lead: ARROW_TIP, wing: easeOut((t - 0.84) / 0.04)}
    if (t < 0.96) {
        const lift = BOUNCE * Math.sin((Math.PI * (t - 0.88)) / 0.08)
        return {tail: ARROW_TOP + lift * 0.4, lead: ARROW_TIP + lift, wing: 1}
    }
    return REST
}

const arrowPath = (state) => {
    if (!state) return ''
    const {tail, lead, wing} = state
    const w = ARROW_WING * wing
    let d = `M${CX} ${tail.toFixed(2)} V${lead.toFixed(2)}`
    if (wing > 0.01) d += ` M${CX - w} ${(lead - w).toFixed(2)} L${CX} ${lead.toFixed(2)} L${CX + w} ${(lead - w).toFixed(2)}`
    return d
}

const ScrollCue = () => {
    const ring = useRef(null)
    const arrow = useRef(null)
    const reduce = useReducedMotion()

    useEffect(() => {
        const ringEl = ring.current
        const arrowEl = arrow.current
        const apply = (val) => {
            const [from, to] = ringWindow(val)
            ringEl.style.strokeDasharray = `${Math.max(to - from, 0)} 2`
            ringEl.style.strokeDashoffset = String(-from)
            arrowEl.setAttribute('d', arrowPath(arrowState(val)))
        }
        apply(0)
        if (reduce) return
        const controls = animate(0, 1, {
            duration: RING_SECONDS,
            ease: 'linear',
            repeat: Infinity,
            onUpdate: apply,
        })
        return () => controls.stop()
    }, [reduce])

    return (
        <button
            type="button"
            style={{ width: RING_W, height: RING_H }}
            aria-label="Scroll to About section"
            onClick={() => scrollToId('about')}
            className="relative grid  place-items-center rounded-full bg-surface/40 text-paper backdrop-blur transition-colors hover:text-accent"
        >
            <svg aria-hidden viewBox={`0 0 ${RING_W} ${RING_H}`} className="absolute inset-0 h-full w-full overflow-visible">
                <defs>
                    <clipPath id="scroll-cue-clip">
                        <path d={RING_PATH} />
                    </clipPath>
                </defs>

                {/* Ring Section */}
                <path d={RING_PATH} fill="none" className="stroke-line" strokeWidth="1.5" />

                {/* Chevron Section */}
                <g clipPath="url(#scroll-cue-clip)">
                    <path
                        ref={arrow}
                        fill="none"
                        className="stroke-accent"
                        strokeWidth="1.85"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </g>

                <path
                    ref={ring}
                    d={RING_PATH}
                    fill="none"
                    pathLength="1"
                    className="stroke-accent"
                    strokeWidth="1.75"
                    style={{ filter: 'drop-shadow(0 0 4px color-mix(in srgb, var(--accent) 90%, transparent))' }}
                />
            </svg>
        </button>
    )
}


const Hero = () => {
    const root = useRef(null)
    const [viewing, setViewing] = useState(null) //
    const role = useTypewriter(site.roles, {
        startDelay: 2000,
        typeSpeed: 130,
        deleteSpeed: 70,
        hold: 3000,
    })

    // One entrance
    useLayoutEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const ctx = gsap.context(() => {
            gsap
                .timeline({defaults: {ease: 'power3.out'}, delay: 0.35})
                .from('[data-greet]', {opacity: 0, y: 16, duration: 0.7})
                .from('.hero-char', {yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.05}, '-=0.35')
                .from('[data-rest]', {opacity: 0, y: 20, duration: 0.8, stagger: 0.12}, '-=0.7')
        }, root)
        return () => ctx.revert()
    }, [])

    return (
        <section
            id="home"
            ref={root}
            className="relative flex min-h-[100svh] items-center overflow-x-clip"
        >
            {/* Glow Section:*/}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_32%_at_50%_26%,color-mix(in_srgb,var(--accent)_9%,transparent),transparent)] lg:bg-[radial-gradient(55%_50%_at_75%_48%,color-mix(in_srgb,var(--accent)_9%,transparent),transparent)]"
            />

            <div className="relative mx-auto grid w-full max-w-6xl items-center gap-4 px-5 pt-24 pb-24 sm:px-6 sm:pt-28 lg:grid-cols-2 lg:gap-6 lg:pt-32 lg:pb-28 2xl:max-w-7xl">
                {/* Left Section */}
                <div className="text-center lg:text-left">
                    <p data-greet className="text-base text-mute sm:text-lg">
                        Hi, I am
                    </p>

                    <h1
                        aria-label={site.firstName}
                        className="mt-1 font-display text-5xl leading-[0.95] font-extrabold tracking-tight min-[400px]:text-6xl sm:text-7xl xl:text-8xl"
                    >
                        {site.firstName.split('').map((ch, i) => (
                            <span
                                key={i}
                                aria-hidden
                                className="inline-block overflow-hidden pb-[0.08em] align-bottom"
                            >
                <span className="hero-char inline-block">{ch}</span>
              </span>
                        ))}
                    </h1>

                    {/* Typing  */}
                    <p
                        data-rest
                        className="mt-4 h-8 font-display text-xl font-medium text-accent min-[400px]:text-2xl sm:mt-5 sm:h-9 sm:text-3xl"
                        aria-label={site.roles.join(', ')}
                    >
            <span aria-hidden>
              {role}
                <span className="caret"/>
            </span>
                    </p>

                    <p
                        data-rest
                        className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-mute sm:text-base lg:mx-0"
                    >
                        {site.tagline}
                    </p>

                    {/*My CV*/}
                    <div data-rest className="mt-7 sm:mt-9">
                        <a
                            href={site.cvUrl}
                            download
                            className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 sm:px-7 sm:py-3.5"
                        >
                            <Download size={18}/>
                            Download CV
                        </a>
                    </div>
                </div>

                {/* Right Section */}
                <CardStack
                    images={site.heroImages}
                    onOpen={setViewing}
                    className="order-first flex justify-center py-2 pr-10 md:pr-12 lg:order-none lg:justify-end lg:py-6 lg:pr-20"
                    cardClass="w-[190px] min-[400px]:w-[215px] sm:w-[250px] md:w-[290px] lg:w-[330px] xl:w-[360px] 2xl:w-[400px]"
                />
            </div>

            {/* Scroll Cue Section */}
            <div className="absolute inset-x-0 inset-y-130 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex justify-center [@media(max-height:700px)_and_(max-width:1023px)]:hidden">
                <ScrollCue/>
            </div>

            {/* Photo Viewer */}
            <Lightbox
                images={site.heroImages}
                index={viewing}
                onClose={() => setViewing(null)}
                onChange={setViewing}
            />
        </section>
    )
}

export default Hero