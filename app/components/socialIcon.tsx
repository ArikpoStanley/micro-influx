import { SocialIconProps } from '@/types'
import Image from 'next/image'
import React from 'react'

export default function socialIcon({ icon }: { icon: SocialIconProps }) {
  return (
    <a href={icon.url} target='_blank' className='w-[56px] h-[56px] rounded-full shadow flex items-center justify-center'>
      <Image
        src={icon.imagePath || '/default-icon.png'}
        alt={`${icon.name || 'Default'} logo`}
        className=''
        width={32}
        height={32}
      />    </a>
  )
}
