import FavoriteInfluencerCard from '@/components/cards/FavoriteInfluencerCard'
import { linkIcon } from '@/helpers/svgs'
import React from 'react'

export default function FavouriteInfluencersSection() {
    return (
        <div className='col-span-1 bg-white mx-0 md:-mx-5 minDesktop:mx-0 my-2 minDesktop:shadow minDesktop:rounded-2xl minDesktop:py-4 px-6'>
            <div className='flex justify-between items-center mb-6 py-4 border-b'>
                <h1 className='text-primary minDesktop:text-xl font-medium'>Favorite Influencers</h1>
                <a className='text-[#0D98FE] flex items-center gap-2' href="#">
                    <div>{linkIcon()}</div>
                </a>
            </div>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((item: number) => <FavoriteInfluencerCard key={item} />)}
        </div>
    )
}
