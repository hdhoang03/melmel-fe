import React, {useEffect, useRef, useState} from 'react'
import PhotoStory from './PhotoStory'
import copy from './letter'
import logo from '../assets/logo_bkhcm.jpg'
import CatWishes from './CatWishes'
import {Sparkles, FloatingStickers} from './Stickers'

export default function Letter() {
  const sheet = useRef(null)
  const [showLetter, setShowLetter] = useState(false)
  const note = useRef(null)
  useEffect(() => {
    if (showLetter) note.current.scrollIntoView({
      block: 'nearest',
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
  }, [showLetter])
  useEffect(() => { sheet.current.focus({preventScroll:true}) }, [])
  return <>
  <article ref={sheet} tabIndex={-1} aria-label="Thư từ mèo"
    className="sheet w-full max-w-lg rounded-lg px-6 py-9 sm:px-12 outline-none">
    <PhotoStory onLastPage={setShowLetter} />
    {!showLetter && <div className="space-y-2 text-left leading-7">
      {copy.lines.map(line => <p key={line}>{line}</p>)}
      <p className="text-right font-bold">{copy.signature}</p>
    </div>}
    <div className="mt-7 flex items-center gap-2 text-xs font-bold text-[#486758]">
      <img src={logo} alt="Logo Bách Khoa TP.HCM" className="size-12 -rotate-6 rounded-lg object-cover shadow-sm"/>{copy.notebook}
    </div>
  </article>
  {showLetter && <CatWishes firstNote={note} />}
  {showLetter && <FloatingStickers />}
  <Sparkles />
  </>
}
