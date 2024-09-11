'use client'
import WhyCard from '@/components/cards/WhyCard'
import { whys } from '@/data/appData'
import { motion } from 'framer-motion'
import React from 'react'
import { whySectionVariant } from './animConfig'


export default function WhySection() {
    return (
        <div>
            <div className='flex flex-col gap-4 mb-8 text-center minDesktop:text-left max-w-[1300px]'>
                <h4 className='text-primary font-neue text-[32px] minDesktop:text-4xl font-medium'>Why Choose Us</h4>
                <p className='text-whiteDarker font-light font-sf text-base minDesktop:text-xl minDesktop:w-7/12'>At Micro Influx, we pride ourselves on being the catalyst for extraordinary brand-influencer partnerships. Our commitment to excellence sets us apart, and here&apos;s why you should choose us</p>
            </div>
            <div className='grid minDesktop:grid-cols-2 midDesktop:grid-cols-3 maxDesktop:grid-cols-4 gap-6 justify-center mx-auto'>
                {whys.map((why, idx) => (
                    <motion.div variants={whySectionVariant} initial='hidden' custom={idx} whileInView='visible' className="" key={idx}>
                        <WhyCard key={idx} why={why} />
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
