import { useEffect, useState } from 'react'

const useTypewriter = (
    words,
    { typeSpeed = 75, deleteSpeed = 40, hold = 1700, startDelay = 0 } = {},
) => {
    const [text, setText] = useState('')
    const [index, setIndex] = useState(0)
    const [deleting, setDeleting] = useState(false)
    const [started, setStarted] = useState(startDelay === 0)

    // Wait before the first letter
    useEffect(() => {
        if (started) return
        const timer = setTimeout(() => setStarted(true), startDelay)
        return () => clearTimeout(timer)
    }, [started, startDelay])

    // Type, hold, delete
    useEffect(() => {
        if (!started) return

        // Reduced motion to just show the first role
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const timer = setTimeout(() => setText(words[0]), 0)
            return () => clearTimeout(timer)
        }

        const word = words[index]
        let timer

        if (!deleting && text === word) {
            timer = setTimeout(() => setDeleting(true), hold)
        } else if (deleting && text === '') {
            timer = setTimeout(() => {
                setDeleting(false)
                setIndex((i) => (i + 1) % words.length)
            }, 0)
        } else {
            timer = setTimeout(
                () =>
                    setText(
                        deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1),
                    ),
                deleting ? deleteSpeed : typeSpeed,
            )
        }

        return () => clearTimeout(timer)
    }, [text, deleting, index, started, words, typeSpeed, deleteSpeed, hold])

    return text
}

export default useTypewriter
