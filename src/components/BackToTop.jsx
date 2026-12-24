import {useEffect, useState} from 'react'
import {AnimatePresence, motion, useScroll, useSpring, useTransform} from 'framer-motion'
import {ArrowUp} from 'lucide-react'
import {scrollToId} from '../lib/scroll'

const BackToTop = () => {
    const [show, setShow] = useState(false)
    const {scrollYProgress} = useScroll()
    const fill = useSpring(scrollYProgress, {stiffness: 140, damping: 30, restDelta: 0.001})
    // const percent = useTransform(scrollYProgress, (v) => `${Math.round(Math.min(Math.max(v, 0), 1) * 100)}%`)

    useEffect(() => {
        const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9)
        onScroll()
        window.addEventListener('scroll', onScroll, {passive: true})
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <AnimatePresence>
            {show && (
                <motion.button
                    type="button"
                    aria-label="Back to top"
                    onClick={() => scrollToId('home')}
                    initial={{opacity: 0, y: 16, scale: 0.8}}
                    animate={{opacity: 1, y: 0, scale: 1}}
                    exit={{opacity: 0, y: 16, scale: 0.8}}
                    transition={{duration: 0.35}}
                    className="shadow-island fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 grid h-14 w-14 place-items-center rounded-full bg-surface/75 text-paper backdrop-blur-xl hover:text-accent"
                >
                    <svg aria-hidden viewBox="0 0 56 56" className="absolute inset-0 h-full w-full -rotate-90">
                        <circle cx="28" cy="28" r="26.5" fill="none" strokeWidth="2" className="stroke-line"/>
                        <motion.circle cx="28" cy="28" r="26.5" fill="none" strokeWidth="3" className="stroke-accent" style={{pathLength: fill}}/>
                    </svg>
                    <span className="flex flex-col items-center">
                        <ArrowUp size={16}/>
                        {/*<motion.span className="text-[10px] font-semibold tabular-nums">{percent}</motion.span>*/}
                    </span>
                </motion.button>
            )}
        </AnimatePresence>
    )
}

export default BackToTop