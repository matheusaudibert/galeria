import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { locale } from './i18n'
import './index.css'

document.documentElement.lang = locale
document.title = locale === 'pt-BR' ? 'galeria.audibert.dev' : 'gallery.audibert.dev'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
