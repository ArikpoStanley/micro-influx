import { Button } from '@/components/buttons'
import CampaignChannels from '@/components/CampaignChannels'
import { activeBookmarkIcon, dot, facebookIcon, inactiveBookmarkIcon, instagramIcon, tiktokIcon, twitterIcon, youtubeIcon } from '@/helpers/svgs'
import { CampaignProps } from '@/types'
import Image from 'next/image'
import React from 'react'

export default function CampaignCardGrid({ campaign }: { campaign: CampaignProps }) {
    return (
        <div className='mt-4 rounded-2xl shadow-md p-4 bg-white'>
            <div className='grid grid-cols-2 justify-between items-start'>
                <div className='flex items-center gap-2'>
                    <Image height={40} width={40} src={campaign.image} alt={campaign.title} />
                    <div>
                        <h5 className='font-bold text-blueDarker text-base'>{campaign.title}</h5>
                        <div className='flex items-center gap-2 font-medium text-[#595959] min-w-[270px]'>
                            <p className='text-sm'>{campaign.brand}</p>
                            <div className='text-black'>
                                {dot()}
                            </div>
                            <p className='text-[13px]'>{campaign.type}</p>
                        </div>
                    </div>
                </div>
                <div className='flex items-center gap-1'>
                    <p className='ml-auto text-[10px] text-navyBlueNormal'>Posted {campaign.posted}</p>
                    {campaign.bookmarked ? activeBookmarkIcon() : inactiveBookmarkIcon()}
                </div>
            </div>
            <p className='my-3 text-navyBlueNormal text-[13px] font-medium'>{campaign.description.slice(0, 100)}</p>
            <div className='mb-3'>
                <p className='text-primary font-medium mb-1 text-[13px]'>Channels</p>
                <CampaignChannels />
            </div>
            <div className="flex justify-between items-center">
                <div className='text-blueDarker'>
                    <p className='font-medium text-sm'>Budget</p>
                    <p className='text-xl font-bold'>{campaign.budget}</p>
                </div>

                <Button className='font-bold text-sm w-[144px] h-[46px]'>Apply Now</Button>
            </div>
        </div>
    )
}
