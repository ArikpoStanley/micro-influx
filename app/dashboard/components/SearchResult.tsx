import CategoryDropdownBtn from '@/app/components/CategoryDropdownBtn'
import { gridIcon, tilesIcon } from '@/app/helpers/svgs'
import React from 'react'

export default function SearchResult() {
    return (
        <div className='flex justify-between items-center my-4'>
            <div>Search Results <span className='font-medium text-primary'>432 Blog Posts</span> Campaigns</div>
            <div className='flex items-center gap-4'>
                <div className='flex justify-between items-center gap-2'>
                    <p>Sort by:</p>
                    <CategoryDropdownBtn />
                </div>
                <div className='flex justify-between items-center'>
                    <button className='p-[6px] rounded-lg bg-[#DBF0FF]'>{gridIcon()}</button>
                    <button className='p-[6px] rounded-lg'>{tilesIcon()}</button>
                </div>
            </div>
        </div>
    )
}
