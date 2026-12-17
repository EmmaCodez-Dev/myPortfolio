
export const THEME_KEY = 'theme'


export const getSystemTheme = () => {
    if (typeof window === 'undefined' || !window.matchMedia) return 'dark'
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export const readStoredTheme = () => {
    try {
        const saved = localStorage.getItem(THEME_KEY)
        return saved === 'light' || saved === 'dark' ? saved : null
    } catch {
        return null
    }
}

export const saveTheme = (theme) => {
    try {
        localStorage.setItem(THEME_KEY, theme)
    } catch {
        // storage blocked
    }
}

export const applyTheme = (theme, animate = false) => {
    const root = document.documentElement
    if (animate) {
        root.classList.add('theme-anim')
        setTimeout(() => root.classList.remove('theme-anim'), 500)
    }
    root.setAttribute('data-theme', theme)
}