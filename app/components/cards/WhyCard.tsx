import { WhyProps } from '@/types'
import Image from 'next/image'
import React from 'react'

export default function WhyCard({why}: {why: WhyProps}) {
  return (
    <div className='hover:bg-blueDarker group border bg-blueDarker minDesktop:bg-white minDesktop:min-h-[410px] rounded-2xl transition-all ease-out hover:-translate-y-[4px] p-6 minDesktop:py-12 minDesktop:px-8 flex flex-col gap-4 items-start md:items-center minDesktop:items-start text-center minDesktop:text-left md:text-center'>
        <Image src='/images/whyIcon.png' height={40} width={40} alt='Pattern design' className='hidden minDesktop:block minDesktop:group-hover:hidden' />
        <Image src='/images/whyIconActive.png' height={40} width={40} alt='Pattern design' className='minDesktop:hidden minDesktop:group-hover:block' />
        <h5 className='text-white minDesktop:text-blueDarker transition-all font-medium text-xl group-hover:text-white text-start'>{why.title}</h5>
        <p className='font-thin minDesktop:text-whiteDarker text-start transition-all text-white group-hover:text-white'>{why.description}</p>
    </div>
  )
}
