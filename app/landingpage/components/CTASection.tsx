import MediumBtn from '@/components/buttons/MediumBtn'
import { GetStartedBtnOptions } from '@/data/appData'
import Image from 'next/image'
import React from 'react'

export default function CTASection() {
    return (
        <div className='grid grid-cols-2 items-center'>
            <div>
                <h4 className='text-4xl xl:text-5xl font-medium text-primary'>Create Campaign</h4>
                <p className='xl:text-[20px] text-grayish my-5 leading-[32px]'>Venenatis praesent lectus mauris turpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat.Venenatis mauris justo scelerisque donec venenatis volutpat.</p>
                <MediumBtn options={GetStartedBtnOptions} />
            </div>
            <Image src='/images/CTA.png' alt='Call to action' width={517} height={677} className='mx-auto' />
        </div>
    )
}
