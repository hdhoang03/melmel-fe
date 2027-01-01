import React from 'react'
import kitty from '../assets/begula_cat.jpg'
import bow from '../assets/ckwcuoi.jpg'
import hello from '../assets/chao.jpg'
import hearts from '../assets/tha_tim.jpg'
import tongue from '../assets/mlen_cat.jpg'
import bunny from '../assets/nam.jpg'
import './stickers.css'

const parade = ['♥', '', { src: kitty }, '✦', '', { src: bow }, '♡', '♥', '', { src: tongue }, '✿', '',
  { src: bunny }, '♡', '✦', '', '♥', '✿', { src: kitty }, '', '♡', { src: hearts }, '', '♥']

export function FloatingStickers() {
  return <div className="floating-hearts" aria-hidden="true">
    {Array.from({ length: 23 }, (_, i) => (
      <span key={'bubble-' + i} className="bubble" style={{
        [i % 2 ? 'left' : 'right']: (1 + i * 5 % 9) + '%',
        animationDelay: (180 + i * 7800) + 'ms',
        animationDuration: (184100 + (i % 3) * 400) + 'ms',
        fontSize: (12 + i * 7 % 12) + 'px',
        '--drift': i % 2 ? '10px' : '-10px'
      }} />
    ))}
    {parade.map((item, i) => (
      <span key={i} className={item.src ? 'portrait' : item ? 'symbol' : 'bubble'} style={{
        [i % 2 ? 'right' : 'left']: item.src ? '1%' : (1 + i * 7 % 11) + '%',
        animationDelay: (250 + i * 175) + 'ms',
        fontSize: (17 + i * 5 % 14) + 'px',
        '--drift': i % 2 ? '8px' : '-8px'
      }}>{item.src ? <img src={item.src} alt="" /> : item}</span>
    ))}
  </div>
}

export function Stickers({ opened = false }) {
  return <span aria-hidden="true" className={opened ? 'inside' : 'outside'}>
    <span className="decal left-decal"><img src={opened ? hearts : kitty} alt="" /></span>
    <span className="decal right-decal"><img src={opened ? bow : hello} alt="" /></span>
  </span>
}

export function Sparkles() {
  return <div className="sparkles" aria-hidden="true">
    {Array.from({ length: 16 }, (_, i) =>
      <span key={i} style={{ '--angle': i * 22.5 + 'deg', '--delay': i % 3 * 75 + 'ms' }}>
        {i % 2 ? '♥' : '✦'}
      </span>)}
  </div>
}
