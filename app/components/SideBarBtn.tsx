import React from 'react'
import { SideButtonProps } from '../types'
import { useGlobalStore } from '@/stores/globalStore'
import LinkTransition from './LinkTransition';

export default function SideBarBtn({option}: {option: SideButtonProps}) {
    const userType = useGlobalStore((state) => state.userType);
    const optionPath = option.hasVariant? `${option.path}/${userType}`: option.path;
    return (
        <LinkTransition href={optionPath} className={`flex items-center mb-1 py-3 px-4 md:px-[18px] w-full rounded-md gap-4 ${option.active ? 'text-white bg-primary' : 'text-navyBlueNormal bg-white'}`}>
            {option?.icon}
            <p className='text-[13px] md:text-[16px] md:font-medium'>{option?.name}</p>
        </LinkTransition>
    )
}
