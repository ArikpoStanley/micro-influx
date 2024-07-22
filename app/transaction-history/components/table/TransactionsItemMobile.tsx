import { CampaignProps, TableHeaderProps } from '@/types'
import Image from 'next/image'
import React from 'react'
import { CampaignStatuses } from '@/data/appData'

export default function TransactionsItemMobile({data, headers}: {data: CampaignProps, headers: TableHeaderProps[]}) {
    const status = CampaignStatuses[data.status.toLowerCase()];

    return (
        <div className="flex minDesktop:hidden pr-4 items-center  border-t py-5">
            <Image height={64} width={64} src={data.image} alt={data.title} />
            <div className='w-full ml-4 flex flex-col gap-[2px]'>
                <div className='flex justify-between items-center w-full text-[10px]'>
                    <p className={`${status.styles} bg-white font-medium`}>{status.title}</p>
                    <p className='text-grayish'>{data.date}</p>
                </div>
                <a href={`campaigns/${data.id}`} className='font-medium text-primary'>{data.title}</a>
                <p className='text-[13px] text-primary font-medium'>{data[headers[3].key as keyof CampaignProps]}</p>
            </div>
        </div>
    )
}
