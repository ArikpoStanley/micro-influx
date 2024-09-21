import React from 'react'
import BrandExploreCampaignsSection from 'components/headers/BrandExplorePageHeader'
import Badge from '@/components/texts/Badge'
import { dot } from '@/helpers/svgs'
import { IoGridOutline } from "react-icons/io5";
import { IoIosList } from "react-icons/io";
import Image from 'next/image'
import { Button } from '@/components/buttons';
import { FiSend } from "react-icons/fi";
import { IoBookmarkOutline } from "react-icons/io5";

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
            <div>
                {/* influencer card */}
                <div>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-4'>
                            <Image height={48} width={48} alt={'the'} src={'/images/campaign3.png'} />
                            <div>
                                <p className='text-xl font-bold text-blueDarker'>Influencer Name</p>

                                <div className='flex items-center gap-2 font-medium font-base text-whiteDarker'>
                                    <p>Category</p>
                                    <div className='text-black'>
                                        {dot()}
                                    </div>
                                    <p>Niche</p>
                                </div>
                            </div>

                        </div>

                        <div className='flex gap-4'>
                            <Button leftIcon={<IoBookmarkOutline className='size-4' />} variant='white' className='h-12 text-sm'>Add to Favorite</Button>
                            <Button leftIcon={<FiSend className='size-4' />} className='h-12 text-sm'>Send Campaign Invite</Button>
                        </div>


                    </div>

                </div>
            </div>
        </>
    )
}
