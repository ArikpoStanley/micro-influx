import React from 'react'
import CustomLink from '../texts/CustomLink'
import Button from '@/components/buttons/Button'
import Label from '@/components/texts/Label'

function CampaignOverviewCard() {
    return (
        <div className='bg-white p-6 rounded-[16px] shadow-sm text-blueDarker'>
            <div className='flex justify-between border-b py-4 mb-6'>
                <p className=' text-xl font-medium'>My Campaigns Overview</p>
                <CustomLink href={'/'}>View all campaigns</CustomLink>
            </div>
            <div className='flex'>
                <div className='border-r w-1/2'>
                    <p className='text-2xl font-medium'>TechGuru Tech Review Series</p>
                    <div className='flex mb-2 text-whiteDarker font-normal text-xl items-center'>
                        <p>Product Review</p>
                        <span className='bg-blueDarker rounded-full w-1 h-1 mx-2'></span>
                        <p>3 hrs ago</p>
                    </div>
                    <Label className='py-[10px] px-4 text-sm w-1/2' variant='blueDarker'>437 Submitted Applications</Label>
                </div>
                <div className='w-1/2'>

                </div>

            </div>
        </div>
    )
}

export default CampaignOverviewCard