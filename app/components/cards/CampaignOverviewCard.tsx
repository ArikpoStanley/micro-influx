import React from 'react'
import CustomLink from '../texts/CustomLink'

function CampaignOverviewCard() {
    return (
        <div className='bg-red-300 p-6 rounded-[16px]'>
            <div className='flex justify-between'>
                <p>My Campaigns Overview</p>
                <CustomLink href={'/'}>View all campaigns</CustomLink>

            </div>
        </div>
    )
}

export default CampaignOverviewCard