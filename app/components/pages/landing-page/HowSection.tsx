'use client'
import HowCard from '@/components/cards/HowCard'
import { hows } from '@/data/appData'
import { HowProps } from '@/types'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'
import { Moirai_One } from 'next/font/google'

export default function HowSection() {
  const howVariant = {
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut', delay: i * 0.5 } }),
    hidden: { opacity: 0, y: 8 },
}
  return (
    <div className='minDesktop:grid grid-cols-2 items-center max-w-full' id="how-it-works">
      <Image src="/images/howImg.png" alt="How it works" width={700} height={561} className='minDesktop:-ml-10 mb-20 minDesktop:mb-0 mx-auto minDesktop:mx-0' />
      <div className='minDesktop:max-w-[400px] mx-auto text-center minDesktop:text-start'>
        <h3 className='text-primary font-normal text-3xl midDesktop:text-4xl mb-8'>How It Works</h3>
        <div className='flex flex-col gap-10 midDesktop:gap-8'>
          {hows.map((how: HowProps, index: number) => (
            <motion.div variants={howVariant} initial={'hidden'} whileInView={'visible'} custom={index} key={index}>
              <HowCard how={how} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
