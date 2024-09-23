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

function InfluencerCard() {
    return (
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
                    <Button leftIcon={<IoBookmarkOutline className='size-4 text-blueDarker' />} variant='white' className='h-12 text-sm'>Add to Favorite</Button>
                    <Button leftIcon={<FiSend className='size-4' />} className='h-12 text-sm'>Send Campaign Invite</Button>
                </div>

            </div>
            <div className='text-blueDarker flex justify-between items-center my-6'>
                <div className='flex items-center gap-2'><FaMoneyBills className='text-blueNormal size-6' /> <p className='text-xl font-bold '>Earned  <span className='text-whiteDarker text-sm'>$450k+</span> </p> </div>
                <div className='flex items-center gap-2'><FaCrown className='text-blueNormal size-6' />91% Job success</div>
                <div className='flex items-center gap-2'><MdLocationOn className='text-blueNormal size-6' />Lagos, Nigeria.</div>
            </div>

            <div>
                <p className='text-navyBlueNormal text-base font-normal'>
                    <span className='font-bold text-blueDarker'>
                        My Bio:
                    </span>
                    lectus feugiat. Sed ultrices duis interdum at odio suspendisse id metus sem. Senectus eu faucibus egestas faucibus dolor tortor ante. Consequat ipsum volutpat arcu est nam tristique. Eget in faucibus massa morbi ornare. Lectus justo id laoreet felis nullam tristique.
                </p>

            </div>

            <div className='gap-2 flex flex-col my-4'>
                <p className='text-sm font-bold text-blueDarker'>Special Skills</p>
                <div className='flex flex-wrap gap-2'>
                    {Array(6).fill(0).map((item, idx) => (
                        <Badge key={idx}>Photography</Badge>
                    ))}
                </div>
            </div>
        </div>

    )
}

export default InfluencerCard