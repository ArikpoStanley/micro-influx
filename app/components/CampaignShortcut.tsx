import React from 'react'
import { CampaignShortcutProps } from '../types'
import Image from 'next/image'
import { frontArrowIcon } from '../helpers/svgs'

export default function CampaignShortcut({ campaign }: { campaign: CampaignShortcutProps }) {
    return (
        <button className='flex justify-between mb-5 w-full'>
            <div className='flex gap-1'>
                <Image src={campaign.iconPath} width={24} height={24} alt='campaign icon' />
                <h6 className='truncate max-w-11/12 text-[13px] md:text-[16px]'>{campaign.text}</h6>
            </div>
            {frontArrowIcon()}
        </button>
    )
}
