import { downArrowIcon } from '@/helpers/svgs'
import { FAQProps } from '@/types'
import React from 'react'

export default function FAQCard({faq}: {faq: FAQProps}) {
  return (
    <div className='w-full border px-6 py-8 rounded-lg'>
        <div className='flex justify-between items-center text-primary mb-4'>
            <h6 className='xl:text-xl font-medium'>{faq.question}</h6>
            <button>{downArrowIcon()}</button>
        </div>
        <p className='text-grayish'>{faq.answer}</p>
    </div>
  )
}
