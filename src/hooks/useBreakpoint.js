import { useEffect, useState } from 'react'

const STEPS = [640, 768, 1024, 1280, 1536]
const read = () =>
    typeof window === 'undefined' ? 3 : STEPS.filter((step) => window.innerWidth >= step).length

const useBreakpoint = () => {
    const [bp, setBp] = useState(read)

    useEffect(() => {
        const onResize = () => setBp(read())
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [])

    return bp
}

export default useBreakpoint
