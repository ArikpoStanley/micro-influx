import { SocialIconProps } from '@/types'
import React from 'react'

export default function socialIcon({icon}: {icon: SocialIconProps}) {
  return (
    <a href={icon.url} target='_blank' className='w-[56px] h-[56px] rounded-full shadow flex items-center justify-center'>
        <img src={icon.imagePath} alt={`${icon.name} logo`} className=''/>
    </a>
  )
}
