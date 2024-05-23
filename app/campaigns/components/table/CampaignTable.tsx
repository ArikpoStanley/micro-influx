import React from 'react'
import TableHeader from './TableHeader'
import { CampaignProps, CampaignTabDataProps } from '@/types'
import Image from 'next/image'
import { headers } from 'next/headers'

export default function CampaignTable({ tabData }: { tabData: CampaignTabDataProps }) {
    return (
        <div className='w-full px-1'>
            <TableHeader headers={tabData.headers} />
            <div className=''>
                {tabData.data.map((item: CampaignProps, index: number) => {
                    // console.log(tabData.data[1])
                    // console.log(tabData.headers[3])
                    return (
                        <div key={index} className='flex justify-between text-[13px] text-grayish px-6 py-4 border-y-[2px]'>
                            <div className='flex items-center'>
                                <Image height={64} width={64} src={item.image} alt={item.title} />
                                <p className=''>{item.title}</p>
                            </div>
                            <p className='py-3'>{item[tabData.headers[1].key as keyof CampaignProps]}</p>
                            <p className='py-3'>{item[tabData.headers[2].key as keyof CampaignProps]}</p>
                            <p className='py-3'>{item[tabData.headers[3].key as keyof CampaignProps]}</p>
                        </div>
                    );
                })}
                {/* <div className='flex justify-between text-[13px] text-grayish px-6 py-4 border-y-[2px]'>
                    <div className='flex items-center'>
                        <Image height={64} width={64} src={tabData.data[0].image} alt={tabData.data[0].title} />
                        <p className=''>{tabData.data[0].title}</p>
                    </div>
                    <p className='py-3'>{tabData.data[0].date}</p>
                    <p className='py-3'>{tabData.data[0].status}</p>
                    <p className='py-3'>{tabData.data[0].fee}</p>
                </div> */}
            </div>
        </div>
    )
}
