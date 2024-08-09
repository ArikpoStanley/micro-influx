/* eslint-disable @next/next/no-img-element */
import { cashIcon, shareIcon } from '@/helpers/svgs'
import React from 'react'
import { CampaignProps } from '@/types'
import SquareButton from '@/components/buttons/OpenMessageBtn'
import TransactionsStatus from '@/(influx)/transaction-history/influencer/components/TransactionsStatus'
import { CampaignStatuses } from '@/data/appData'
import ShareCampaignBtn from '@/components/buttons/ShareCampaignBtn'
import TransactionsDetailsItems from '@/(influx)/transaction-history/influencer/components/TransactionsDetailsPageItems'

export default function TransactionsDetailPageHeader({ campaign }: { campaign: CampaignProps }) {
    return (
        <div className='border-b pb-6'>
            <div className=''>
                <div className='flex justify-between items-center'>
                    <TransactionsStatus status={CampaignStatuses[campaign.status.toLowerCase()]} />
                    <p className='text-[10px] minDesktop:text-[13px]'>Posted {campaign.posted}</p>
                </div>
            </div>
            <div className="flex mt-4 items-center">
                <img src={campaign.image} alt={campaign.title} className='w-[64px] h-[64px]' />
                <div className="ml-4 flex flex-col justify-between py-1">
                    <div className="flex gap-4 items-center">
                        <h4 className="minDesktop:text-2xl font-semibold minDesktop:font-bold text text-primary">{campaign.title}</h4>
                        <div className='hidden minDesktop:block'>
                            <ShareCampaignBtn />
                        </div>
                        <div className='text-primary minDesktop:hidden'>{shareIcon()}</div>
                    </div>
                    <div className="minDesktop:flex gap-10 mt-1">
                        <div className="flex gap-2 items-center text-grayish">
                            <div>{cashIcon()}</div>
                            <h6 className='font-bold minDesktop:text-xl'>{campaign.fee}</h6>
                            <p className='text-[10px]'>(+including product samples).</p>
                        </div>

                        <div className="hidden minDesktop:block">
                            <TransactionsDetailsItems campaign={campaign} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="minDesktop:hidden mt-1">
                <TransactionsDetailsItems campaign={campaign} />
            </div>
            <div className='mt-4 minDesktop:hidden'>
                <SquareButton text="" onClick={() => {}}/>
            </div>
        </div>
    )
}
