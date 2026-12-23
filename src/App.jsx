import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './lib/gsap'
import { setLenis } from './lib/scroll'
import { site } from './data/site'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Stack from './components/Stack'
import Placeholder from './components/Placeholder'
import Cursor from './components/Cursor'
import BackToTop from "./components/BackToTop.jsx";

const App = () => {
    // Smooth scrolling
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        })
        setLenis(lenis)

        lenis.on('scroll', ScrollTrigger.update)
        const tick = (time) => lenis.raf(time * 1000)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)

        // once web fonts have loaded and shifted the layout
        document.fonts?.ready.then(() => ScrollTrigger.refresh())

        return () => {
            gsap.ticker.remove(tick)
            lenis.destroy()
            setLenis(null)
        }
    }, [])

    return (
        <>
            <Cursor />
            <Header />
            <BackToTop/>

            <main>
                <Hero />
                <About />
                <Stack />
                <Placeholder id="projects" title="Projects">
                    Selected work will go here.
                </Placeholder>
                <Placeholder id="contact" title="Contact">
                    Write to me at {site.email}.
                </Placeholder>
            </main>

            {/* Footer Section */}
            <footer className="border-t border-line px-5 py-8 text-center text-sm text-mute">
                © {new Date().getFullYear()} {site.brand}. Built by {site.firstName}.
            </footer>
        </>
    )
}

export default App
