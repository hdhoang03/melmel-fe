import React, {useEffect, useRef, useState} from 'react'
import PhotoStory from './PhotoStory'
import copy from './letter'
import logo from '../assets/logo_bkhcm.jpg'
import hearts from '../assets/tha_tim.jpg'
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
  {showLetter && <article ref={note} aria-label="Thư năm mới" className="sheet mt-8 w-full max-w-lg rounded-lg px-6 py-7 text-left sm:px-12">
    <div className="flex items-center justify-between">
      <h2 className="text-xl font-bold">{copy.newYear.greeting}</h2>
      <img src={hearts} alt="" className="w-20 rotate-6 rounded-full shadow-sm" />
    </div>
    <p className="my-4 leading-8">{copy.newYear.message}</p>
    <p className="text-right font-bold">{copy.newYear.signature}</p>
  </article>}
  {showLetter && <FloatingStickers />}
  <Sparkles />
  </>
}
