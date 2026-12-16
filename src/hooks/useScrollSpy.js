import { useEffect, useState } from 'react'

// Returns the id of the section currently crossing the middle of the screen.
const useScrollSpy = (ids) => {
    const [active, setActive] = useState(ids[0])
    const key = ids.join('|')

    useEffect(() => {
        const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
        if (!els.length) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id)
                })
            },
            { rootMargin: '-45% 0px -50% 0px' },
        )

        els.forEach((el) => observer.observe(el))
        return () => observer.disconnect()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key])

    return active
}

export default useScrollSpy
