import HowCard from '@/components/cards/HowCard'
import { hows } from '@/data/appData'
import { HowProps } from '@/types'
import Image from 'next/image'
import React from 'react'

export default function HowSection() {
  return (
    <div className='minDesktop:grid grid-cols-2 items-center max-w-full'>
      <Image src="/images/howImg.png" alt="How it works" width={700} height={561} className='minDesktop:-ml-10 mb-20 minDesktop:mb-0' />
      <div className='minDesktop:max-w-[400px] mx-auto text-center minDesktop:text-start'>
        <h3 className='text-primary font-semibold text-3xl midDesktop:text-4xl mb-8'>How It Works</h3>
        <div className='flex flex-col gap-10 midDesktop:gap-8'>
          {hows.map((how: HowProps, index: number) => (
            <HowCard how={how} key={index} />
          ))}
        </div>
      </div>
    </div>
  )
}
