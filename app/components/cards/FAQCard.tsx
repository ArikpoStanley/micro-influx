'use client'

import { downArrow, upArrow } from '@/helpers/svgs'
import { FAQProps } from '@/types'
import React, { useState } from 'react'

export default function FAQCard({faq}: {faq: FAQProps}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`border px-6 py-8 rounded-lg overflow-hidden transition-max-height duration-500 ease-in-out ${isOpen ? 'max-h-[28rem] bg-[#E7F5FF] border-primary' : 'max-h-[7rem]'}`}>
        <button className='flex justify-between items-center text-primary mb-4 w-full' onClick={() => setIsOpen(!isOpen)}>
            <h6 className='minDesktop:text-xl'>{faq.question}</h6>
            <div>
              {isOpen ? upArrow() : downArrow()}
            </div>
        </button>
        <p className={`text-whiteDarker font-light opacity-0 transition-opacity duration-500 ${isOpen ? 'opacity-100' : ''}`}>{faq.answer}</p>
    </div>
  )
}
