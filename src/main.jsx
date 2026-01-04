import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './components/header.jsx'
import Entry from './components/entry.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Entry/>
  </StrictMode>,
)
