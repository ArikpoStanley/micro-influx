import React from 'react'
import Badge from '@/components/texts/Badge'
import Image from 'next/image'
import { Button } from '@/components/buttons';
import { FiSend } from "react-icons/fi";
import { IoBookmarkOutline } from "react-icons/io5";
import { FaMoneyBills } from "react-icons/fa6";
import { FaCrown } from "react-icons/fa6";
import { MdLocationOn } from "react-icons/md";
import { dot } from '@/helpers/svgs'

function InfluencerCardGrid() {
    return (
        <div>
            <div className='bg-white rounded-2xl p-6 mb-4'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-4'>
                        <Image height={48} width={48} alt={'the'} src={'/images/campaign3.png'} />
                        <div>
                            <p className='text-xl font-bold text-blueDarker'>Influencer Name</p>

                            <div className='flex items-center gap-2 font-medium text-base text-whiteDarker'>
                                <p>Category</p>
                                <div className='text-black'>
                                    {dot()}
                                </div>
                                <p>Niche</p>
                            </div>
                        </div>
                    </div>

                    <div className='flex gap-4'>
                        <IoBookmarkOutline className='size-6 text-blueDarker' />
                    </div>

                </div>
                <div className='text-blueDarker text-base flex justify-between items-center my-6'>
                    <div className='flex items-center gap-2'><FaMoneyBills className='text-blueNormal size-6' /> <p className='font-bold '>$450k+  <span className='text-whiteDarker text-sm'>Earned</span> </p> </div>
                    <div className='flex items-center gap-2'><MdLocationOn className='text-blueNormal size-6' />Lagos, Nigeria.</div>
                </div>

                <div>
                    <p className='text-navyBlueNormal text-base font-normal truncate'>
                        <span className='font-bold text-blueDarker'>
                            My Bio:
                        </span>
                        lectus feugiat. Sed ultrices duis interdum at odio suspendisse id metus sem. Senectus eu faucibus egestas faucibus dolor tortor ante. Consequat ipsum volutpat arcu est nam tristique. Eget in faucibus massa morbi ornare. Lectus justo id laoreet felis nullam tristique.
                    </p>
                </div>

                <div className='gap-2 flex flex-col my-4'>
                    <p className='text-sm font-bold text-blueDarker'>Special Skills</p>
                    <div className='flex flex-wrap gap-2'>
                        {Array(2).fill(0).map((item, idx) => (
                            <Badge key={idx}>Photography</Badge>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default InfluencerCardGrid