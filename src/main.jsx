import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Context from './context/context.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <Context>
    <App />
  </Context>  
)
