/* eslint-disable @next/next/no-img-element */
import { cashIcon, peopleIcon, shapesIcon, tailedBackArrow, timeIcon } from '@/helpers/svgs'
import React from 'react'
import { CampaignProps } from '@/types'
import SquareButton from '@/components/buttons/SquareButton'
import CampaignStatus from '../components/CampaignStatus'
import { CampaignStatuses } from '@/data/appData'
import ShareCampaignBtn from '@/components/buttons/ShareCampaignBtn'

export default function CampaignDetailPageHeader({ campaign }: { campaign: CampaignProps }) {
    return (
        <div className='border-b pb-6'>
            <div className=''>
                <div className='flex justify-between items-center'>
                    <CampaignStatus status={CampaignStatuses[campaign.status.toLowerCase()]} />
                    <p className='text-[13px]'>Posted {campaign.posted}</p>
                </div>
            </div>
            <div className="flex mt-4">
                <img src={campaign.image} alt={campaign.title} className='' />
                <div className="ml-4 flex flex-col justify-between py-1">
                    <div className="flex gap-4 items-center">
                        <h4 className="text-2xl font-bold text text-primary">{campaign.title}</h4>
                        <ShareCampaignBtn />
                    </div>
                    <div className="flex gap-10">
                        <div className="flex gap-2 items-center text-grayish">
                            <div>{cashIcon()}</div>
                            <h6 className='font-bold text-xl'>{campaign.fee}</h6>
                            <p>(+including product samples).</p>
                        </div>

                        <div className="flex gap-2 items-center text-grayish">
                            <div>{shapesIcon()}</div>
                            <h6 className='font-medium'>{campaign.type}</h6>
                        </div>

                        <div className="flex gap-2 items-center text-grayish">
                            <div>{peopleIcon()}</div>
                            <h6 className='font-medium'>15 Influencers</h6>
                        </div>

                        <div className="flex gap-2 items-center text-grayish">
                            <div>{timeIcon()}</div>
                            <h6 className='font-medium'>3 Weeks</h6>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
