import React from 'react'
import { peopleIcon, shapesIcon, shareIcon, tailedBackArrow, timeIcon } from '@/helpers/svgs'
import { CampaignProps } from '@/types'


export default function CampaignDetailsItems({campaign, userType}: { campaign: CampaignProps, userType?: 'brand' | 'influencer' }) {
    return (
        <div className={`flex justify-between minDesktop:gap-10 text-[10px] fold:text-[13px] minDesktop:text-[16px] ${userType === 'brand' ? 'text-white' : 'text-grayish'}`}>
            <div className="flex gap-2 items-center">
                <div>{shapesIcon()}</div>
                <h6 className='font-medium'>{campaign.type}</h6>
            </div>
            <div className="flex gap-2 items-center">
                <div>{peopleIcon()}</div>
                <h6 className='font-medium'>15 Influencers</h6>
            </div>
            <div className="flex gap-2 items-center">
                <div>{timeIcon()}</div>
                <h6 className='font-medium'>3 Weeks</h6>
            </div>
        </div>
    )
}
