import React from 'react'
import { downArrowIcon } from '../helpers/svgs'

export default function CategoryDropdownBtn() {
  return (
    <button className='flex items-center bg-[#E7F5FF] py-1 px-3 rounded-lg gap-4 font-medium'>
        <p className='text-primary text-[13px] fold:text-base'>Best Match</p>
        {downArrowIcon()}
    </button>
  )
}
