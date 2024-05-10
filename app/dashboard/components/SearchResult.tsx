import CategoryDropdownBtn from '@/app/components/CategoryDropdownBtn'
import { gridIcon, tilesIcon } from '@/app/helpers/svgs'
import React from 'react'
import { useViewStore } from '../store/viewStore';
import { ViewStoreType } from '@/app/types';

export default function SearchResult() {
    const { view, setView } = useViewStore() as ViewStoreType;

    return (
        <div className='flex justify-between items-center my-4'>
            <div>Search Results <span className='font-medium text-primary'>432 Blog Posts</span> Campaigns</div>
            <div className='flex items-center gap-4'>
                <div className='flex justify-between items-center gap-2'>
                    <p>Sort by:</p>
                    <CategoryDropdownBtn />
                </div>
                <div className='flex justify-between items-center'>
                    <button onClick={() => setView('grid')} className={`p-[6px] rounded-lg ${view === 'grid' ? 'bg-[#DBF0FF]' : ''}`}>{gridIcon()}</button>
                    <button onClick={() => setView('list')} className={`p-[6px] rounded-lg ${view === 'list' ? 'bg-[#DBF0FF]' : ''}`}>{tilesIcon()}</button>
                </div>
            </div>
        </div>
    )
}
