import { SearchBar2 } from '@/components/SearchBar'
import { searchIcon } from '@/helpers/svgs'
import React from 'react'

export default function ChatList() {
    return (
        <div className='border-r h-full'>
            <div className='py-3 border-b -ml-4 px-4 relative items-center'>
                <div className='hidden minDesktop:block relative rounded-lg w-full pr-4'>
                    <div className='text-primary absolute left-4 top-[55%] translate-y-[-58%] z-50'>{searchIcon()}</div>
                    <input type="search" placeholder='Search...' className='bg-lightBlue py-2 pl-10 pr-3 rounded-md w-full relative placeholder:text-primary' />
                </div>
            </div>
                        {/* <input type='search' className='bg-lightBlue py-2 px-8 rounded-md w-full relative' placeholder='Search...' />
            <div className='ml-4 absolute'>{searchIcon()}</div> */}

        </div>
    )
}
