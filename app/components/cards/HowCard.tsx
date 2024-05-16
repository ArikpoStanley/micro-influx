import { HowProps } from '@/types'
import React from 'react'

export default function HowCard({how}: {how: HowProps}) {
  return (
    <div className=''>
        {how.icon}
        <h3 className='text-primary text-lg midDesktop:text-xl font-bold mt-2 mb-1'>{how.title}</h3>
        <p className='text-[#737373] text-sm midDesktop:text-[16px]'>{how.description}</p>
    </div>
  )
}
