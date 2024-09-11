'use client'

import { linkIcon, progressBar } from '@/helpers/svgs'
import Image from 'next/image'
import React from 'react'
import { Progress } from "antd";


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
                        <Progress percent={15} status="active" strokeColor='#0D98FE' trailColor='#B4DFFF' />
                    </div>
                </div>
            </div>

            <div className='text-navyBlueNormal'>Complete your profile with details showcasing your skills and personality. Stand out and attract more opportunities.</div>
        </div>
    )
}
