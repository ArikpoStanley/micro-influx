import React from 'react'
import TableHeader from './TableHeader'
import { CampaignProps, CampaignTabDataProps } from '@/types'
import Image from 'next/image'
import { headers } from 'next/headers'
import TableColumn from './TableColumn'

export default function CampaignTable({ tabData }: { tabData: CampaignTabDataProps }) {
    return (
        <div className='w-full px-1'>
            <TableHeader headers={tabData.headers} />
            <div className=''>
                {tabData.data.map((item: CampaignProps, index: number) => (
                    <TableColumn data={item} headers={tabData.headers} key={index} />
                )
                )}
            </div>
        </div>
    )
}
