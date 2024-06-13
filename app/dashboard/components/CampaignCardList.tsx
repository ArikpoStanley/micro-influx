import { activeBookmarkIcon, dot, facebookIcon, inactiveBookmarkIcon, instagramIcon, tiktokIcon, twitterIcon, youtubeIcon } from '@/helpers/svgs'
import { CampaignProps } from '@/types'
import Image from 'next/image'
import React from 'react'

export default function CampaignCardList({ campaign }: { campaign: CampaignProps }) {
    return (
        <div className='my-4 rounded-2xl shadow-md p-6 hidden minDesktop:block'>
            <div className='flex justify-between items-start'>
                <div className='flex items-center'>
                    <Image height={64} width={64} src={campaign.image} alt={campaign.title} />
                    <div>
                        <h5 className='text-xl font-bold text-primary'>{campaign.title}</h5>
                        <div className='flex items-center gap-2 font-medium text-[#595959]'>
                            <p>{campaign.brand}</p>
                            <div className='text-black'>
                                {dot()}
                            </div>
                            <p>{campaign.type}</p>
                        </div>
                    </div>
                </div>
                <div className='flex items-center gap-2'>
                    <p className='text-[13px] text-[#0D1821]'>Posted {campaign.posted}</p>
                    {campaign.bookmarked ? activeBookmarkIcon() : inactiveBookmarkIcon()}
                </div>
            </div>
            <p className='my-6 text-[#0D1821] text-xl'>{campaign.description}</p>
            <div className="flex justify-between">
                <div>
                    <p className='text-primary font-medium mb-1'>Channels</p>
                    <div className="flex items-center gap-2">
                        {instagramIcon()}
                        {tiktokIcon()}
                        {youtubeIcon()}
                        {twitterIcon()}
                        {facebookIcon()}
                        <p className='text-[13px] text-primary'>+ 2 more</p>
                    </div>
                </div>

                <div className='text-primary'>
                    <p className='font-medium mb-1'>Budget</p>
                    <h2 className='text-2xl font-bold'>{campaign.budget}</h2>
                </div>

                <button className='font-bold text-white bg-primary rounded-lg py-3 px-12'>Apply Now</button>
            </div>
        </div>
    )
}
