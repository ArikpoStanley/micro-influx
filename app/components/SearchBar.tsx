import React from 'react'
import { searchIcon } from '../helpers/svgs'

export default function SearchBar() {
  return (
    <div className='flex h-[50px] w-[450px] bg-[#E7F5FF] rounded-l-lg'>
        <input type="search" placeholder='Search Description' className='bg-[#E7F5FF] h-full w-full rounded-lg pl-4' />
        <button className='bg-primary p-4 rounded-lg'>{searchIcon()}</button>
    </div>
  )
}
