'use client'

import { linkIcon, progressBar } from '@/app/helpers/svgs'
import Image from 'next/image'
import React from 'react'
import ProgressBar from "@ramonak/react-progress-bar";


export default function ProfileInfo() {
    return (
        <div className='py-4 px-6 rounded-2xl border border-primary text-[13px]'>
            <div className='flex justify-between items-center border-b pb-2'>
                <h4 className='text-[20px] font-medium text-primary'>Profile Information</h4>
                <button className='text-[#0D98FE]'>{linkIcon()}</button>
            </div>

            <div className='flex items-center gap-2 my-4'>
                <Image src='/images/oliviaDp.png' width={56} height={56} className='rounded-lg' alt='Olivia Dp' />
                <div className='w-full'>
                    <h6 className='text-primary font-bold'>Olivia Jacobs Jacobs</h6>
                    <div className='items-center'>
                        <ProgressBar completed={15} animateOnRender baseBgColor='#B4DFFF' bgColor='#0D98FE'/>
                        {/* <span className='font-medium text-[#0D1821]'>15%</span> */}
                    </div>
                </div>
            </div>

            <div className='text-[#0D1821]'>Complete your profile with details showcasing your skills and personality. Stand out and attract more opportunities.</div>
        </div>
    )
}
