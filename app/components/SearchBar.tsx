import React from 'react'
import { searchIcon } from '../helpers/svgs'

type Props = {
  placeholder?: string
}

export default function SearchBar(props: Props) {
  return (
    <div className='minDesktop:flex h-11 lg:h-[50px] md:w-[450px] minDesktop:max-w-[450px] max-w-[450px] bg-[#E7F5FF] rounded-l-lg hidden'>
      <input type="search" placeholder={props.placeholder ?? 'Search Description'} className='bg-[#E7F5FF] h-full w-full rounded-lg px-4' />
      <button className='bg-primary p-4 rounded-lg text-white'>{searchIcon()}</button>
    </div>
  )
}

export function SearchBar2(props: Props) {
  return (
    <div className='hidden minDesktop:block relative bg-[#E7F5FF] rounded-lg h-11 mt-2 w-full'>
      <div className='text-primary absolute left-3 top-[55%] translate-y-[-50%]'>{searchIcon()}</div>
      <input type="search" placeholder={props.placeholder ?? 'Search Description'} className='bg-[#E7F5FF] h-full w-full rounded-lg pl-9 pr-2 placeholder:text-primary placeholder:text-[13px] placeholder:font-medium' />
    </div>
  )
}


export function SearchBarMobile() {
  return (
    <div className='relative bg-[#E7F5FF] rounded-lg h-11 mt-2 minDesktop:hidden'>
      <div className='text-primary absolute left-3 top-[55%] translate-y-[-50%]'>{searchIcon()}</div>
      <input type="search" placeholder='Search Campaigns' className='bg-[#E7F5FF] h-full w-full rounded-lg pl-9 placeholder:text-primary placeholder:text-[13px] placeholder:font-medium' />
    </div>
  )
}

export function SkillsSearchBar(props: Props) {
  return (
    <div className='flex h-[50px] border rounded-lg'>
      <input type="search" placeholder={props.placeholder ?? 'Search Description'} className='h-full w-full rounded-lg px-4' />
      <button className='bg-primary p-4 rounded-lg text-white'>{searchIcon()}</button>
    </div>
  )
}
