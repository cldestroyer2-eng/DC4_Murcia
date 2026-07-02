import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppLoad from './AppLoad.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppLoad />
  </StrictMode>,
)
