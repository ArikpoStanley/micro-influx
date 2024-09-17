import CategoryDropdownBtn from '@/components/CategoryDropdownBtn'
import { gridIcon, tilesIcon } from '@/helpers/svgs'
import React from 'react'
import { useViewStore } from '../store/viewStore';
import { ViewStoreType } from '@/types';
import { SearchBar2 } from '@/components/SearchBar';
import FilterBtn from '@/components/buttons/FilterBtn';

type Props = {
    userType?: 'brand' | 'influencer';
}

export default function SearchResult(props: Props) {
    const { view, setView } = useViewStore() as ViewStoreType;

    return (
        <div className='flex justify-between items-center my-4'>
           {props.userType === 'brand' ? 
           <div className='hidden minDesktop:flex items-center w-1/2 h-full gap-4'>
               <SearchBar2 />
               <FilterBtn />
           </div> : <div className='text-base text-navyBlueNormal font-normal'>Search Results <span className='font-medium text-blueDarker'>432 Blog Posts</span> Campaigns</div>}
            <div className='flex items-center gap-4'>
                <div className='hidden minDesktop:flex justify-between items-center gap-2'>
                    <p className='text-[13px] fold:text-base'>Sort by:</p>
                    <CategoryDropdownBtn />
                </div>
                <div className='minDesktop:flex justify-between items-center hidden'>
                    <button onClick={() => setView('grid')} className={`p-[6px] rounded-lg ${view === 'grid' ? 'bg-[#DBF0FF]' : ''}`}>{gridIcon()}</button>
                    <button onClick={() => setView('list')} className={`p-[6px] rounded-lg ${view === 'list' ? 'bg-[#DBF0FF]' : ''}`}>{tilesIcon()}</button>
                </div>
            </div>
        </div>
    )
}
