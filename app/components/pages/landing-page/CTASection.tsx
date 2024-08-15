import MediumBtn from '@/components/buttons/MediumBtn'
import { GetStartedBtnOptions } from '@/data/appData'
import Image from 'next/image'
import React from 'react'

export default function CTASection() {
    return (
        <div className='minDesktop:grid grid-cols-2 items-center'>
            <Image src='/images/CTA.png' alt='Call to action' width={517} height={677} className='mx-auto mb-10 minDesktop:hidden' />
            <div className='text-left flex flex-col gap-4 max-w-[450px]'>
                <h4 className='text-3xl leading-none minDesktop:text-4xl midDesktop:text-5xl font-normal text-primary'>Create Campaign</h4>
                <p className='text-sm minDesktop:text-base minDesktop:text-[20px] text-grayish leading-[25px] minDesktop:leading-[32px]'>Venenatis praesent lectus mauris turpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat.Venenatis mauris justo scelerisque donec venenatis volutpat.</p>
                <MediumBtn options={GetStartedBtnOptions} />
            </div>
            <Image src='/images/CTA.png' alt='Call to action' width={517} height={677} className='mx-auto hidden minDesktop:block' />
        </div>
    )
}
