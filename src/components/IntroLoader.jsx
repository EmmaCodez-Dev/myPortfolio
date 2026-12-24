import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const HEIGHT = 52
const getWidth = () =>
    window.innerWidth < 768 ? Math.min(250, window.innerWidth - 136) : 270

const WORD = 'PORTFOLIO'
const DRAW = 1.4 // seconds
const LEAVE_AT = 3000 // milliseconds

const IntroLoader = ({ onDone }) => {
    const reduce = useReducedMotion()
    const [width] = useState(getWidth)
    const [leaving, setLeaving] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => setLeaving(true), reduce ? 700 : LEAVE_AT)
        return () => clearTimeout(timer)
    }, [reduce])

    return (
        <motion.div
            role="status"
            aria-label="Loading portfolio"
            className="fixed inset-0 z-[100] grid place-items-center bg-ink"
            animate={{ opacity: leaving ? 0 : 1 }}
            transition={{ duration: 0.5 }}
            onAnimationComplete={() => leaving && onDone()}
        >
            <div className="relative grid place-items-center" style={{ width, height: HEIGHT }}>
                <svg aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
                    <motion.rect
                        width="100%"
                        height="100%"
                        rx="26"
                        fill="none"
                        strokeWidth="2"
                        className="stroke-accent"
                        initial={{ pathLength: reduce ? 1 : 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: DRAW, ease: 'easeInOut' }}
                    />
                </svg>

                {/* letter spacing  */}
                <span aria-hidden className="flex overflow-hidden pl-[0.28em] font-display text-sm font-bold tracking-[0.28em] text-paper">
                    {WORD.split('').map((letter, i) => (
                        <motion.span
                            key={i}
                            initial={{ y: reduce ? 0 : '110%' }}
                            animate={{ y: 0 }}
                            transition={{ delay: DRAW - 0.2 + i * 0.06, duration: 0.4 }}
                        >
                            {letter}
                        </motion.span>
                    ))}
                </span>
            </div>
        </motion.div>
    )
}

export default IntroLoader