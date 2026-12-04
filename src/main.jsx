import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// Pause all CSS animations automatically when the browser tab is hidden
if (typeof document !== 'undefined') {
  const syncVisibility = () => {
    document.documentElement.classList.toggle('wk-paused-all', document.hidden)
  }
  document.addEventListener('visibilitychange', syncVisibility)
  syncVisibility()
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
