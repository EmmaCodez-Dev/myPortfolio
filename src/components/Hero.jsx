import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Download } from 'lucide-react'
import { gsap } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'
import { site } from '../data/site'
import useTypewriter from '../hooks/useTypewriter'
import CardStack from './CardStack'
import Lightbox from './Lightbox'


const RING_SECONDS = 8
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

// Returns [start, end] of the visible part of the ring, as 0..1 around the circle
const ringWindow = (t) => {
    if (t < 0.4) return [0, 1] // full ring
    if (t < 0.62) return [easeInOut((t - 0.4) / 0.22), 1] // erase: the start edge travels round to the end
    if (t < 0.7) return [0, 0] // clear
    if (t < 0.92) return [0, easeInOut((t - 0.7) / 0.22)] // draw: the end edge travels round from the start
    return [0, 1]
}

const ScrollCue = () => {
    const ring = useRef(null)
    const reduce = useReducedMotion()

    useEffect(() => {
        const el = ring.current
        const apply = (val) => {
            const [from, to] = ringWindow(val)
            el.style.strokeDasharray = `${Math.max(to - from, 0)} 2`
            el.style.strokeDashoffset = String(-from)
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
            aria-label="Scroll to About section"
            onClick={() => scrollToId('about')}
            className="relative grid h-11 w-11 place-items-center rounded-full bg-surface/40 text-paper backdrop-blur transition-colors hover:text-accent sm:h-12 sm:w-12"
        >
            {/* Ring Section */}
            <svg
                aria-hidden
                viewBox="0 0 48 48"
                className="absolute inset-0 h-full w-full -rotate-90 overflow-visible"
            >
                <circle cx="24" cy="24" r="22.5" fill="none" className="stroke-line" strokeWidth="1.5" />
                <circle
                    ref={ring}
                    cx="24"
                    cy="24"
                    r="22.5"
                    fill="none"
                    pathLength="1"
                    className="stroke-accent"
                    strokeWidth="1.75"
                    style={{ filter: 'drop-shadow(0 0 4px color-mix(in srgb, var(--accent) 90%, transparent))' }}
                />
            </svg>

            {/* Chevron Section */}
            <motion.span
                animate={{ y: [0, 0, 8, 0, 4, 0, 0] }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: 3,
                    times: [0, 0.3, 0.4, 0.5, 0.58, 0.66, 1],
                    ease: 'easeOut',
                }}
            >
                <ChevronDown size={22} />
            </motion.span>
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
                .timeline({ defaults: { ease: 'power3.out' }, delay: 0.35 })
                .from('[data-greet]', { opacity: 0, y: 16, duration: 0.7 })
                .from('.hero-char', { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.05 }, '-=0.35')
                .from('[data-rest]', { opacity: 0, y: 20, duration: 0.8, stagger: 0.12 }, '-=0.7')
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

            <div className="relative mx-auto grid w-full max-w-6xl items-center gap-4 px-5 pb-24 pt-24 sm:px-6 sm:pt-28 lg:grid-cols-2 lg:gap-6 lg:pb-28 lg:pt-32 2xl:max-w-7xl">
                {/* Left Section */}
                <div className="text-center lg:text-left">
                    <p data-greet className="text-base text-mute sm:text-lg">
                        Hi, I am
                    </p>

                    <h1
                        aria-label={site.firstName}
                        className="mt-1 font-display text-5xl font-extrabold leading-[0.95] tracking-tight min-[400px]:text-6xl sm:text-7xl xl:text-8xl"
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
                <span className="caret" />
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
                            <Download size={18} />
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
            <div className="absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex justify-center [@media(max-height:700px)_and_(max-width:1023px)]:hidden">
                <ScrollCue />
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
