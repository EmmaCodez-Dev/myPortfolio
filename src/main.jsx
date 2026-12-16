import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.jsx'
import { applyTheme, readStoredTheme } from './lib/theme.js'

// Dark by default. Light only if the visitor chose it before (saved in localStorage).
applyTheme(readStoredTheme() ?? 'dark')

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
)
