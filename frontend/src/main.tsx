import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fistula-prototype.css'
import './styles/fistula-training-report.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
