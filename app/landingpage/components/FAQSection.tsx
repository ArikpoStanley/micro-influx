import FAQCard from '@/components/cards/FAQCard'
import { FAQs } from '@/data/appData'
import React from 'react'

export default function FAQSection() {
  return (
    <div className='flex flex-col items-center max-w-[814px] mx-auto'>
        <h5 className='text-primary text-3xl font-medium mb-10 text-center minDesktop:text-left'>Frequently Asked Questions</h5>
        <div className='flex flex-col gap-4 w-full'>{FAQs.map((faq, index) => (<FAQCard key={index} faq={faq} />))}</div>
    </div>
  )
}
