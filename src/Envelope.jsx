import React from 'react'
import illustration from './envelope.svg'
import {Stickers} from './Stickers'

export default function Envelope({onOpen}) {
  return <section>
    <h1 className="text-[clamp(1.75rem,6vw,2.6rem)] font-bold tracking-tight">Có thư từ mèo!</h1>
    <button onClick={onOpen} className="group mt-3 flex cursor-pointer flex-col items-center rounded-xl focus-visible:outline-3 outline-offset-8 outline-green-800">
      <span className="relative block w-[min(88vw,510px)]">
        <img src={illustration} alt="" className="w-full" />
        <Stickers />
        <span className="absolute inset-x-0 top-[79%] text-[clamp(14px,3.8vw,21px)] font-bold">Mèo giao tận tay</span>
      </span>
      <span className="mt-5 flex items-center gap-3 rounded-full bg-[#38664e] px-9 py-3.5 text-lg font-bold text-white shadow-[0_4px_0_#244632] transition-colors group-hover:bg-[#2d563f] group-active:translate-y-1">
        Mở thư
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="15" rx="3"/><path d="m3 7 9 7 9-7"/>
        </svg>
      </span>
    </button>
  </section>
}
