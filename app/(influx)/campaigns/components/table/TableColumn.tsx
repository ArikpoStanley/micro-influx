import { CampaignProps, TableHeaderProps } from '@/types'
import Image from 'next/image'
import React from 'react'
import { CampaignStatuses } from '@/data/appData'
import CampaignStatus from '../CampaignStatus';

export default function TableColumn({ data, headers }: { data: CampaignProps, headers: TableHeaderProps[] }) {
    const status = CampaignStatuses[data.status.toLowerCase()];

    return (
        <div className='hidden minDesktop:grid minDesktop: grid-cols-5 gap-2 justify-between items-center text-[13px] px-6 py-4 border-t-[0.2px] border-b-[2px]'>
            <div className='flex items-center  minDesktop:gap-4 col-span-2'>
                <Image height={64} width={64} src={data.image} alt={data.title} />
                <a href={`brand/${data.id}`} className='text-primary font-semibold'>{data.title}</a>
            </div>
            {/* {headers.slice(1).map((header, index) => <p className='' key={index}>{data[header.key as keyof CampaignProps]}</p>)} */}
        
            <p className='text-navyBlueNormal'>{data[headers[1].key as keyof CampaignProps]}</p>
             
        
            <CampaignStatus status={status}  />
        
        
            <p className='font-medium text-navyBlueNormal minDesktop:pl-14'>{data[headers[3].key as keyof CampaignProps]}</p>
            
        
        </div>
    )
}
