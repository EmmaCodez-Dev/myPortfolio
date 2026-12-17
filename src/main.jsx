import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.jsx'
import { applyTheme, getSystemTheme, readStoredTheme } from './lib/theme.js'

applyTheme(readStoredTheme() ?? getSystemTheme())

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
)