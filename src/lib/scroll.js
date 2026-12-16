// Holds the Lenis instance so any component can scroll smoothly to a section.
let lenis = null

export const setLenis = (instance) => {
    lenis = instance
}

export const scrollToId = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    if (lenis) {
        lenis.scrollTo(el, { duration: 1.4 })
    } else {
        el.scrollIntoView({ behavior: 'smooth' })
    }
}

// Used by the photo viewer to freeze the page while it is open
export const stopScroll = () => {
    if (lenis) lenis.stop()
    else document.body.style.overflow = 'hidden'
}

export const startScroll = () => {
    if (lenis) lenis.start()
    else document.body.style.overflow = ''
}
