import React from 'react'
import TableHeader from './TableHeader'
import { CampaignProps, CampaignTabDataProps } from '@/types'
import Image from 'next/image'
import { headers } from 'next/headers'
import TableColumn from './TableColumn'
import CampaignItemMobile from './CampaignItemMobile'

export default function CampaignItem({ tabData }: { tabData: CampaignTabDataProps }) {
    return (
        <div className='w-full px-1'>
             <TableHeader headers={tabData.headers} />
            <div className=''>
                {tabData.data.map((data: CampaignProps, index: number) => {
                    return (
                        <div key={index} className=''>
                            <TableColumn data={data} headers={tabData.headers} />
                            <CampaignItemMobile data={data} headers={tabData.headers} />
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
