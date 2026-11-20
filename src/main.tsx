import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import type { Lang } from './content'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/700.css'
import './styles.css'

const lang: Lang = document.documentElement.dataset.lang === 'en' ? 'en' : 'zh'
const root = document.getElementById('root')

if (!root) {
  throw new Error('Root element missing')
}

createRoot(root).render(
  <StrictMode>
    <App lang={lang} />
  </StrictMode>,
)
