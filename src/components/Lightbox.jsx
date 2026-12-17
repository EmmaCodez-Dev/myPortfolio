import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { startScroll, stopScroll } from '../lib/scroll'

const EASE = [0.22, 1, 0.36, 1]


const Lightbox = ({ images, index, onClose, onChange }) => {
    const open = index !== null
    const many = images.length > 1

    useEffect(() => {
        if (!open) return
        stopScroll()
        return () => startScroll()
    }, [open])

    const prev = () => onChange((index - 1 + images.length) % images.length)
    const next = () => onChange((index + 1) % images.length)

    useEffect(() => {
        if (!open) return
        const onKey = (ev) => {
            if (ev.key === 'Escape') onClose()
            if (ev.key === 'ArrowRight') onChange((index + 1) % images.length)
            if (ev.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open, index, images.length, onClose, onChange])

    const arrow =
        'absolute grid h-12 w-12 place-items-center rounded-full border border-line bg-surface/70 text-paper backdrop-blur transition-colors hover:border-accent/60 hover:text-accent bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 md:bottom-auto md:top-1/2 md:-translate-y-1/2'

    return (
        <AnimatePresence>
            {open && (
                /* close */
                <motion.div
                    key="lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Photo viewer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md"
                >
                    {/* Photo Section */}
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.img
                            key={index}
                            src={images[index].src}
                            alt={images[index].alt}
                            initial={{ opacity: 0, scale: 0.88 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            onClick={(ev) => ev.stopPropagation()}
                            // swipe left/right to change photo on touch screens
                            drag={many ? 'x' : false}
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.35}
                            onDragEnd={(_, info) => {
                                if (info.offset.x < -70) next()
                                else if (info.offset.x > 70) prev()
                            }}
                            style={{ touchAction: 'pan-y' }}
                            className="h-auto min-h-[40dvh] w-auto max-h-[74dvh] max-w-[94vw] rounded-3xl border border-edge/10 object-contain shadow-2xl md:max-h-[86dvh]"
                        />
                    </AnimatePresence>

                    {/* Close Button */}
                    <button
                        type="button"
                        aria-label="Close photo"
                        onClick={onClose}
                        className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/70 text-paper backdrop-blur transition-colors hover:border-accent/60 hover:text-accent sm:right-5"
                    >
                        <X size={18} />
                    </button>

                    {/* Arrows */}
                    {many && (
                        <>
                            <button
                                type="button"
                                aria-label="Previous photo"
                                onClick={(ev) => {
                                    ev.stopPropagation()
                                    prev()
                                }}
                                className={`${arrow} -translate-x-[3.25rem] md:left-4 md:translate-x-0`}
                            >
                                <ChevronLeft size={22} />
                            </button>
                            <button
                                type="button"
                                aria-label="Next photo"
                                onClick={(ev) => {
                                    ev.stopPropagation()
                                    next()
                                }}
                                className={`${arrow} translate-x-1 md:left-auto md:right-4 md:translate-x-0`}
                            >
                                <ChevronRight size={22} />
                            </button>
                        </>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default Lightbox
