import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted fonts, bundled by Vite — no runtime requests to Google Fonts.
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/dm-sans'
import './index.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
