import MediumBtn from '@/components/buttons/MediumBtn'
import { GetStartedBtnOptions } from '@/data/appData'
import Image from 'next/image'
import React from 'react'

export default function CTASection() {
    return (
        <div className='minDesktop:grid grid-cols-2 items-center'>
            <Image src='/images/CTA.png' alt='Call to action' width={517} height={677} className='mx-auto mb-10 minDesktop:hidden' />
            <div className='text-center minDesktop:text-left'>
                <h4 className='text-3xl minDesktop:text-4xl midDesktop:text-5xl font-semibold text-primary'>Create Campaign</h4>
                <p className='text-sm minDesktop:text-base minDesktop:text-[20px] text-grayish my-5 leading-[25px] minDesktop:leading-[32px]'>Venenatis praesent lectus mauris turpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat.Venenatis mauris justo scelerisque donec venenatis volutpat.</p>
                <div className='mx-auto w-fit minDesktop:mx-0'>
                    <MediumBtn options={GetStartedBtnOptions} />
                </div>
            </div>
            <Image src='/images/CTA.png' alt='Call to action' width={517} height={677} className='mx-auto hidden minDesktop:block' />
        </div>
    )
}
