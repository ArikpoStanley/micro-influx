import React from 'react'
import TableHeader from './TableHeader'
import { CampaignTabProps } from '@/types'
import Image from 'next/image'

export default function CampaignTable({ tabData }: { tabData: CampaignTabProps }) {
    return (
        <div className='w-full px-1'>
            <TableHeader headers={tabData.headers} />
            <div className=''>
                <div className='flex justify-between text-[13px] text-grayish px-6 py-4 border-y-[2px]'>
                    <div className='flex items-center'>
                        <Image height={64} width={64} src={tabData.data[0].image} alt={tabData.data[0].title} />
                        <p className=''>{tabData.data[0].title}</p>
                    </div>
                    <p className='py-3'>{tabData.data[0].date}</p>
                    <p className='py-3'>{tabData.data[0].status}</p>
                    <p className='py-3'>{tabData.data[0].fee}</p>
                </div>
            </div>
        </div>
    )
}
