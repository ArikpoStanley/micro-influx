import { HowProps } from '@/types'
import React from 'react'

export default function HowCard({how}: {how: HowProps}) {
  return (
    <div className='max-w-[270px] mx-auto minDesktop:mx-0 flex flex-col items-center minDesktop:items-start'>
        <div className='w-fit mx-auto minDesktop:mx-0'>{how.icon}</div>
        <h3 className='text-primary text-lg midDesktop:text-xl font-normal mt-2 mb-1'>{how.title}</h3>
        <p className='text-whiteDarker font-thin text-sm midDesktop:text-[16px]'>{how.description}</p>
    </div>
  )
}
