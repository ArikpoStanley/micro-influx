/* eslint-disable @next/next/no-img-element */
import { cashIcon, downArrow, downArrowIcon, shareIcon } from '@/helpers/svgs'
import React from 'react'
import { CampaignProps } from '@/types'
import SquareButton, { OpenMessageButton } from '@/components/buttons/OpenMessageBtn'
import CampaignStatus from '../components/CampaignStatus'
import { CampaignStatuses } from '@/data/appData'
import ShareCampaignBtn from '@/components/buttons/ShareCampaignBtn'
import CampaignDetailsItems from './CampaignDetailsItems'
import { Button } from '@/components/buttons'



export default function CampaignDetailPageHeader({ campaign, userType }: { campaign: CampaignProps, userType?: "brand" | "influencer" }) {
    return (
        <div className={`border-b pb-6 ${userType === 'brand' ? 'bg-[url("/images/financialOverviewBG.png")] text-white rounded-2xl py-5 px-5' : ''}`}>
            <div className=''>
                {userType === 'brand' ? <div className='flex justify-between items-center'>
                    <div>
                        <OpenMessageButton>Open Campaign</OpenMessageButton>
                        </div>
                        {/* <SquareButton text='Open Campaign' onClick={() => {
                            //TODO: implement this method
                        }} userType={userType} /> */}
                
                    <button className='text-[10px] minDesktop:text-[13px] flex items-center gap-1'>Show More Details <span>{downArrowIcon()}</span></button>
                </div> : <div className='flex justify-between items-center'>
                    <CampaignStatus status={CampaignStatuses[campaign.status.toLowerCase()]} />
                    <p className='text-[10px] minDesktop:text-[13px]'>Posted {campaign.posted}</p>
                </div>}

            </div>
            <div className="flex mt-4 items-center">
                <img src={campaign.image} alt={campaign.title} className='w-[64px] h-[64px]' />
                <div className="ml-4 flex flex-col justify-between py-1">
                    <div className="flex gap-4 items-center">
                        <h4 className={`minDesktop:text-2xl font-semibold minDesktop:font-bold text ${userType === 'brand' ? 'text-white' : 'text-primary'}`}>{campaign.title}</h4>
                        <div className='hidden minDesktop:block'>
                            <ShareCampaignBtn userType={userType} />
                        </div>
                        <div className='text-white minDesktop:hidden'>{shareIcon()}</div>
                    </div>
                    <div className="minDesktop:flex gap-10 mt-2">
                        <div className={`flex gap-2 items-center ${userType === 'brand' ? 'text-white' : 'text-grayish'}`}>
                            <div className='ipadMiniAbove:w-6 w-3'>{cashIcon()}</div>
                            <h6 className='font-bold minDesktop:text-xl text-[13px]'>{campaign.fee}</h6>
                            <p className='text-[10px]'>(+including product samples).</p>
                        </div>

                        <div className="hidden minDesktop:block">
                            <CampaignDetailsItems userType={userType} campaign={campaign} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="minDesktop:hidden mt-1">
                <CampaignDetailsItems userType={userType} campaign={campaign} />
            </div>
            <div className='mt-4 minDesktop:hidden'>
                <Button variant='white' >
                  Open Message
                </Button>    
                
            </div>
        </div>
    )
}
