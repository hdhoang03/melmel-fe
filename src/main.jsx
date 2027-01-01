import React, {useState} from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/700.css'
import './style.css'
import Envelope from './Envelope'
import Letter from './Letter.jsx'

function App() {
  const [open, setOpen] = useState(false)
  return <main className="grid min-h-dvh place-items-center px-5 py-10 text-center">
    {open ? <Letter /> : <Envelope onOpen={() => setOpen(true)} />}
  </main>
}
createRoot(document.getElementById('root')).render(<App />)
