import CampaignChannels from '@/components/CampaignChannels'
import { activeBookmarkIcon, cashIcon, crownIcon, dot, facebookIcon, inactiveBookmarkIcon, instagramIcon, linkIcon, tiktokIcon, twitterIcon, youtubeIcon } from '@/helpers/svgs'
import { CampaignProps } from '@/types'
import Image from 'next/image'
import React from 'react'

export default function InfluencerApplicationCardGrid() {
    return (
        <div className='mt-4 rounded-2xl shadow-lg p-6 h-[290px]'>
            <div className='grid grid-cols-2 justify-between items-start'>
                <div className='flex items-center gap-2'>
                    <Image height={40} width={40} src='/images/oliviaDp.png' alt='Influencer DP' />
                    <div>
                        <div className='flex items-center justify-between pr-6'>
                            <h5 className='font-bold text-primary'>Mike Rock</h5>
                            <button className='text-[13px] text-primary'>{linkIcon()}</button>
                        </div>
                        <div className='flex items-center gap-2 font-medium text-[#595959] min-w-[270px]'>
                            <p className='text-[13px]'>Guitar / Music</p>
                            <div className='text-black'>
                                {dot()}
                            </div>
                            <p className='text-[13px]'>3 hours ago</p>
                        </div>
                    </div>
                </div>
                <div className='flex items-center gap-1'>
                    
                </div>
            </div>
            <div className='flex items-center justify-between font-bold text-navyBlueNormal mt-6 mb-4'>
                <div className='flex items-center gap-2'>
                    <div>{cashIcon()}</div>
                    <p>$3500</p>
                </div>

                <div className='flex items-center gap-2 text-[13px] font-medium'>
                    <div>{crownIcon()}</div>
                    <p>91% Job success</p>
                </div>
            </div>
            <p className='my-3 text-[#0D1821] text-[13px] font-medium'><span className='text-primary font-bold'>My Bio:</span> sit lectus feugiat. Sed ultrices duis interdum at odio suspendisse id metus sem. Senectus eu faucibus egestas faucibus dolor tortor ante. Consequat ipsum volutpat arcu est nam tristique. Eget in faucibus massa morbi ornare. Lectus laoreet felis nullam tristique.</p>
        </div>
    )
}
