import SearchBar from '@/app/components/SearchBar'
import React from 'react'
import SearchResult from './SearchResult'

export default function ExploreHeader() {
  return (
    <div>
        <div className='flex justify-between items-center'>
            <h4 className='text-[31px] text-primary font-medium'>Explore Campaigns</h4>
            <SearchBar />
        </div>
        <SearchResult />
    </div>
  )
}
