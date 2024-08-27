'use client';
import MediumBtn from '@/components/buttons/MediumBtn'
import { GetStartedBtnOptions } from '@/data/appData'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion';

export default function CTASection() {
    const ctaVariant = {
        visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut', delay: i * 0.14 } }),
        hidden: { opacity: 0, y: 8 },
    }
    return (
        <motion.div variants={ctaVariant} initial='initial' whileInView='visible' className='minDesktop:grid grid-cols-2 items-center '>
            <Image src='/images/CTA.png' alt='Call to action' width={517} height={677} className='mx-auto mb-10 minDesktop:hidden' />
            <motion.div variants={ctaVariant} initial='hidden' custom={1} whileInView={'visible'} className='minDesktop:text-left text-center flex flex-col gap-4 max-w-[450px] items-center minDesktop:items-start mx-auto minDesktop:mx-0'>
                <motion.h4 variants={ctaVariant} initial='hidden' custom={2} whileInView={'visible'} className='text-3xl leading-none minDesktop:text-4xl midDesktop:text-5xl font-normal text-primary'>Create Campaign</motion.h4>
                <motion.p variants={ctaVariant} initial='hidden' custom={3} whileInView={'visible'} className='text-sm minDesktop:text-base minDesktop:text-[20px] font-thin text-grayish leading-[25px] minDesktop:leading-[32px]'>Venenatis praesent lectus mauris turpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat.Venenatis mauris justo scelerisque donec venenatis volutpat.</motion.p>
                <motion.div variants={ctaVariant} initial='hidden' custom={4} whileInView={'visible'}>
                <MediumBtn options={GetStartedBtnOptions} />
                </motion.div>
            </motion.div>
            <Image src='/images/CTA.png' alt='Call to action' width={517} height={677} className='mx-auto hidden minDesktop:block' />
        </motion.div>
    )
}
