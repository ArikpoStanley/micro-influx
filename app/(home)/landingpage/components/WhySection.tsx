import WhyCard from '@/components/cards/WhyCard'
import { whys } from '@/data/appData'
import React from 'react'

export default function WhySection() {
    return (
        <div>
            <div className='flex flex-col gap-6 mb-8 text-center minDesktop:text-left'>
                <h4 className='text-primary text-3xl minDesktop:text-4xl font-semibold'>Why Choose Us</h4>
                <p className='text-grayish minDesktop:text-xl minDesktop:w-7/12'>At Micro Influx, we pride ourselves on being the catalyst for extraordinary brand-influencer partnerships. Our commitment to excellence sets us apart, and here&apos;s why you should choose us</p>
            </div>
            <div className='grid minDesktop:grid-cols-2 midDesktop:grid-cols-3 maxDesktop:grid-cols-4 gap-6 justify-center mx-auto'>
                {whys.map((why, idx) => (
                    <WhyCard key={idx} why={why} />
                ))}
            </div>
        </div>
    )
}
