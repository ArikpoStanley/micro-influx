import { WhyProps } from '@/types'
import Image from 'next/image'
import React from 'react'

export default function WhyCard({why}: {why: WhyProps}) {
  return (
    <div className='border min-h-[410px] rounded-2xl pt-12 px-8 flex flex-col gap-4'>
        <Image src='/images/whyIcon.png' height={80} width={80} alt='Pattern design' />
        <h5 className='text-primary font-bold text-xl'>{why.title}</h5>
        <p className='text-[#737373]'>{why.description}</p>
    </div>
  )
}
