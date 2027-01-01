import React from 'react'
import copy from './letter'

export default function CatWishes({firstNote}) {
  return <section aria-label="Ba lời nhắn gửi bà Mini" className="mt-8 grid w-full max-w-lg gap-6 text-left">
    {copy.wishes.map(({name, role, photo, color, message}, index) => (
      <article key={name} ref={index === 0 ? firstNote : null}
        className="sheet wish scroll-mb-6 rounded-xl px-6 py-7 sm:px-10"
        style={{'--delay': index * 350 + 'ms'}}>
        <header className="flex items-center gap-4">
          <img src={photo} alt={name} className="size-24 -rotate-3 rounded-2xl border-4 border-white object-cover shadow-md" />
          <div>
            <h2 className="text-xl font-bold">{name}</h2>
            <span className="mt-2 inline-block rounded-full px-3 py-1 text-sm" style={{background: color}}>{role}</span>
          </div>
        </header>
        <p className="mt-5 leading-8">{message}</p>
        <footer className="mt-3 text-right text-xs font-bold text-[#775546]">{index + 1} / {copy.wishes.length}</footer>
      </article>
    ))}
  </section>
}
