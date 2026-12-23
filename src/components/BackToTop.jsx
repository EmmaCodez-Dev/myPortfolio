import {useEffect, useState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {ArrowUp} from 'lucide-react'
import {scrollToId} from '../lib/scroll'

const BackToTop = () => {
    const [show, setShow] = useState(false)

    // Show the button once the hero is scrolled past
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
                    transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
                    className="shadow-island fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 grid h-12 w-12 place-items-center rounded-full border border-line bg-surface/75 text-paper backdrop-blur-xl transition-colors hover:border-accent/60 hover:text-accent "
                >
                    <ArrowUp size={20}/>
                </motion.button>
            )}
        </AnimatePresence>
    )
}

export default BackToTop