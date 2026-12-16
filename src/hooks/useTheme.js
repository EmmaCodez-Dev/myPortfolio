import { useCallback, useEffect, useRef, useState } from 'react'
import { THEME_KEY, applyTheme, readStoredTheme, saveTheme } from '../lib/theme'


const useTheme = () => {
    const [theme, setTheme] = useState(() => readStoredTheme() ?? 'dark')
    const first = useRef(true)


    useEffect(() => {
        applyTheme(theme, !first.current)
        first.current = false
    }, [theme])

    // Keep other open tabs of the site in sync
    useEffect(() => {
        const onStorage = (ev) => {
            if (ev.key === THEME_KEY) setTheme(readStoredTheme() ?? 'dark')
        }
        window.addEventListener('storage', onStorage)
        return () => window.removeEventListener('storage', onStorage)
    }, [])

    const toggle = useCallback(() => {
        const next = theme === 'dark' ? 'light' : 'dark'
        saveTheme(next)
        setTheme(next)
    }, [theme])

    return { theme, toggle }
}

export default useTheme
