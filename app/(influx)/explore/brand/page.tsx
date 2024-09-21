import React from 'react'
import BrandExploreCampaignsSection from 'components/headers/BrandExplorePageHeader'
import Badge from '@/components/texts/Badge'
import { IoGridOutline } from "react-icons/io5";
import { IoIosList } from "react-icons/io";
import InfluencerCardSection from '@/components/cards/InfluencerCardSection';

export default function Dashboard() {

    const advancedFilters = [
        {
            name: 'Category',
            description: 'Tech Influencer'
        },
        {
            name: 'Location',
            description: 'World Wide'
        },
    ]
    return (
        <>
            <BrandExploreCampaignsSection />
            <div className='flex justify-between items-center my-4'>
                <div className='flex md:flex-row gap-4 items-center flex-col'>
                    <p className='text-base text-blueDarker font-normal'>Advance Filter:</p>
                    <div className='flex justify-center items-center gap-2 flex-wrap'>
                        {advancedFilters.map((item, idx) => (
                            <Badge key={idx} className='text-sm md:text-base'>{item.name}: {item.description}</Badge>
                        ))}
                    </div>
                </div>

                <div className='md:flex justify-center items-center gap-2 hidden'>
                    <span className='p-[6px] rounded-lg bg-blueLight cursor-pointer'>
                        <IoGridOutline className='size-6 text-blueDarker' />
                    </span>
                    <span className='p-[6px] rounded-lg bg-blueLight cursor-pointer'>
                        <IoIosList className='size-6 text-blueDarker' />
                    </span>
                </div>
            </div>
            {/* influencer card section */}
            <InfluencerCardSection/>
        </>
    )
}
