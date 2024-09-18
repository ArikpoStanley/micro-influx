import SearchBar, { SearchBarMobile } from '@/components/SearchBar'
import { Button } from '@/components/buttons'
import HeaderNotifBtns from '@/components/buttons/HeaderNotifBtns'
import Logo from '@/components/logo'
import { messageNotificationIcon, notificationIcon } from '@/helpers/svgs'
import Image from 'next/image'
import React from 'react'
import { IoAdd } from "react-icons/io5";


export default function DashboardHeaderBrand() {
    return (
        <div className=''>
            <header className='hidden lg:flex justify-between items-center'>
                <p className='text-blueDarker text-[18px] font-medium'>My Dashboard</p>
                <div className='flex justify-center items-center gap-4'>
                    <HeaderNotifBtns />
                    <Button className='' leftIcon={<IoAdd className='text-white size-6'/>}>Create a New Campaign</Button>
                </div>

            </header>

            {/* Mobile Header */}
            <header className='pr-1'>
                <div className='lg:hidden flex justify-between items-center'>
                    <div className='rounded-md bg-[url("/images/think.png")] bg-cover h-8 w-8'></div>
                    <Logo />
                    <button>
                        {notificationIcon()}
                    </button>
                </div>
                <SearchBarMobile />
            </header>
        </div>
    )
}
