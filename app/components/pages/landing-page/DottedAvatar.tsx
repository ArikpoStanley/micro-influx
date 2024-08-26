'use client'
import Image from 'next/image'
import React from 'react'
import {motion, useAnimate} from 'framer-motion'
import ColoredDot from './ColoredDot'
import { cn } from '@/helpers/utility'

const DottedAvatar = ({imageSrc, customClassName}: {imageSrc: string, customClassName?: string}) => {

  return (
    <motion.div whileHover={{scale: 1.1}} className={cn("w-[48px] h-[48px] relative rounded-full", customClassName)}>
      <div className="w-full h-full rounded-full overflow-hidden">
      <Image src={imageSrc} alt="Avatar" fill objectFit='cover' className='rounded-full'/>
      </div>
      <div className='absolute right-[0px] top-[0px]'>
        <ColoredDot color='blue' size={10} />
      </div>
    </motion.div>
  )
}

export default DottedAvatar
