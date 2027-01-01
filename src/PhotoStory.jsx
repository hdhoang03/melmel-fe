import React, { useState } from 'react'
import milo from '../assets/meo_milo.jpg'
import stare from '../assets/begula_cat.jpg'
import tongue from '../assets/mlen_cat.jpg'
import { Stickers } from './Stickers'

const pages = [
    [milo, 'Mèo đeo nơ bên hộp Milo', 'Đề bài', 'Có 1 hộp Milo và 2 đứa học bài. Chia sao cho đều? ~Meow', 'Xem mèo giải', '#fff'],
    [stare, 'Mèo tròn mắt', 'Bài làm của mèo', 'Có 2 việc, chia cho 2 đứa. Mỗi đứa 1 việc.', 'Khoan, hai việc gì?', '#e4f3fb'],
    [tongue, 'Mèo lè lưỡi', 'Đáp án', 'Bà học bài. Tui uống Milo. Chia đều quá còn gì! hehe', 'Quay lại', '#fff0c8']
]

export default function PhotoStory({ onLastPage }) {
    const [index, setIndex] = useState(0)
    const [src, alt, title, text, action, color] = pages[index]
    return <button type="button" className="photo relative mx-auto mb-7 block w-full max-w-64 cursor-pointer p-3 shadow-md focus-visible:outline-green-800"
        style={{ backgroundColor: color, rotate: index === 1 ? '2deg' : '-2deg' }}
        onClick={() => {
            const next = (index + 1) % pages.length
            setIndex(next)
            onLastPage(next === pages.length - 1)
        }}>
        <span key={index} className="story-page block">
            <span className="relative block">
                <img src={src} alt={alt} className="aspect-square w-full object-cover" />
                <Stickers opened />
            </span>
            <span className="mt-3 flex items-center justify-between text-xs font-bold text-[#38664e]">
                {title}<span>{index + 1} / {pages.length}</span>
            </span>
            <span className="mt-1 block min-h-10 text-left text-sm leading-5">{text}</span>
        </span>
        <span className="mt-2 inline-block rounded-full bg-[#38664e] px-4 py-2 text-xs font-bold text-white">{action} →</span>
    </button>
}
