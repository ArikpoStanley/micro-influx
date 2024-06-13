import React from 'react'
import { facebookIcon, instagramIcon, tiktokIcon, twitterIcon, youtubeIcon } from '@/helpers/svgs'

export default function CampaignChannels() {
    return (
        <div className="flex items-center gap-2">
            {instagramIcon()}
            {tiktokIcon()}
            {youtubeIcon()}
            {twitterIcon()}
            {facebookIcon()}
            <p className='text-[13px] text-primary'>+ 2 more</p>
        </div>
    )
}
