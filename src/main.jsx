import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/fraunces/opsz.css'
import './index.css'
import App from './App.jsx'

const savedTheme = window.localStorage.getItem('pelveon-theme')
const preferredTheme =
  savedTheme === 'light' || savedTheme === 'dark'
    ? savedTheme
    : window.matchMedia?.('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark'

document.documentElement.dataset.theme = preferredTheme
document.documentElement.style.colorScheme = preferredTheme

const metaTheme = document.querySelector('meta[name="theme-color"]')
if (metaTheme) {
  metaTheme.setAttribute('content', preferredTheme === 'dark' ? '#000000' : '#f4f7fb')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
