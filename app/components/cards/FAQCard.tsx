'use client'

import { downArrow, upArrow } from '@/helpers/svgs'
import { FAQProps } from '@/types'
import React, { useState } from 'react'

export default function FAQCard({faq}: {faq: FAQProps}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`border px-6 py-8 rounded-lg overflow-hidden transition-max-height duration-500 ease-in-out ${isOpen ? 'max-h-[28rem] bg-[#E7F5FF] border-primary' : 'max-h-[7rem]'}`}>
        <div className='flex justify-between items-center text-primary mb-4'>
            <h6 className='minDesktop:text-xl font-semibold'>{faq.question}</h6>
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? upArrow() : downArrow()}
            </button>
        </div>
        <p className={`text-grayish opacity-0 transition-opacity duration-500 ${isOpen ? 'opacity-100' : ''}`}>{faq.answer}</p>
    </div>
  )
}
