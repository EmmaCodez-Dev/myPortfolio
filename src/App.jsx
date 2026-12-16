import {useEffect} from 'react'
import Lenis from 'lenis'
import {gsap, ScrollTrigger} from './lib/gsap'
import {setLenis} from './lib/scroll'
import Header from './components/Header'
import Placeholder from './components/Placeholder'
import Cursor from './components/Cursor'

const App = () => {
    // Smooth scrolling (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync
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

        // Re-measure once web fonts have loaded and shifted the layout
        document.fonts?.ready.then(() => ScrollTrigger.refresh())

        return () => {
            gsap.ticker.remove(tick)
            lenis.destroy()
            setLenis(null)
        }
    }, [])

    return (
        <>
            <Cursor/>
            <Header/>

            <main>
                <Placeholder id="home" title="Home">
                    The hero goes here.
                </Placeholder>
                <Placeholder id="about" title="About">
                    The about section goes here.
                </Placeholder>
                <Placeholder id="stack" title="Stack">
                    The stack section goes here.
                </Placeholder>
                <Placeholder id="projects" title="Projects">
                    Selected work will go here.
                </Placeholder>
                <Placeholder id="contact" title="Contact">
                    Contact details will go here.
                </Placeholder>
            </main>
        </>
    )
}

export default App
