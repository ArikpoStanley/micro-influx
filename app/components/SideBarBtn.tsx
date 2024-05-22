import React from 'react'
import { SideButtonProps } from '../types'

export default function SideBarBtn({option}: {option: SideButtonProps}) {
    return (
        <a href={option.path} className={`flex items-center mb-1 py-3 px-4 md:px-[18px] w-full rounded-md gap-4 ${option.active ? 'text-white bg-primary' : 'text-[#0D1821] bg-white'}`}>
            {option?.icon}
            <p className='text-[13px] md:text-[16px] md:font-medium'>{option?.name}</p>
        </a>
    )
}
