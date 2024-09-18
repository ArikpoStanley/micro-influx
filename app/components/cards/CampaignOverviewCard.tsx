import React from 'react'
import CustomLink from '../texts/CustomLink'
import Button from '@/components/buttons/Button'
import Badge from '@/components/texts/Badge'
import { TbExternalLink } from "react-icons/tb";

function CampaignOverviewCard() {

    const campaignDetails = [
        {
            number: 123,
            detail: 'Active'
        },
        {
            number: 20,
            detail: 'Under Review'
        },
        {
            number: 395,
            detail: 'Completed'
        },
        {
            number: 65,
            detail: 'Deleted'
        },
    ]
    return (
        <div className='bg-white p-6 rounded-[16px] shadow-sm text-blueDarker'>
            <div className='flex justify-between border-b py-4 mb-6'>
                <p className=' text-xl font-medium'>My Campaigns Overview</p>
                <CustomLink href={'#'} rightIcon={<TbExternalLink className='text-blueNormal size-4'/>}>View all campaigns</CustomLink>
            </div>
            <div className='flex'>
                <div className='border-r w-1/2'>
                    <p className='text-2xl font-medium'>TechGuru Tech Review Series</p>
                    <div className='flex mb-2 text-whiteDarker font-normal text-xl items-center'>
                        <p>Product Review</p>
                        <span className='bg-blueDarker rounded-full w-1 h-1 mx-2'></span>
                        <p>3 hrs ago</p>
                    </div>
                    <Badge className='py-[10px] px-4 text-sm w-1/2' variant='blueDarker'>437 Submitted Applications</Badge>
                </div>
                <div className='w-1/2 flex flex-col'>
                    <div className='flex justify-end'>
                        <Badge className='px-1 py-2 w-[45%]'>638 campaigns in total</Badge>
                    </div>
                    <div className='flex justify-end mt-9'>
                        {campaignDetails.map((item, idx) => (
                            <div key={idx} className='flex flex-col mr-4 items-center'>
                                <p className='text-2xl font-medium'>{item.number}</p>
                                <p className='text-base font-normal'>{item.detail}</p>
                            </div>
                        ))}
                    </div>


                </div>

            </div>
        </div>
    )
}

export default CampaignOverviewCard