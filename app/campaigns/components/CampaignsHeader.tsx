import SearchBar, { SearchBarMobile } from '@/components/SearchBar'
import Logo from '@/components/logo'
import { messageNotificationIcon, notificationIcon, plusIcon } from '@/helpers/svgs'
import Image from 'next/image'
import React from 'react'

export default function CampaignsHeader() {
    return (
        <div>
            <header className='hidden minDesktop:flex justify-between'>
                <h3 className='text-primary text-[31px] font-medium'>Campaigns</h3>
                <SearchBar />
                <div className='flex gap-6'>
                    <button>
                        {messageNotificationIcon()}
                    </button>
                    <button>
                        {notificationIcon()}
                    </button>
                </div>
            </header>

            {/* Mobile Header */}
            <header className='pr-1'>
                <div className='minDesktop:hidden flex justify-between'>
                    <div className='rounded-md bg-[url("/images/think.png")] bg-cover h-8 w-8'></div>
                    <h3 className='text-primary font-medium'>Campaigns</h3>
                    <div className='flex items-center gap-4'>
                        <button>
                            {plusIcon()}
                        </button>
                        <button>
                            {notificationIcon()}
                        </button>
                    </div>
                </div>
                <SearchBarMobile />
            </header>
        </div>
    )
}
