import HeaderNotifBtns, { HeaderNotifBtnsMobile } from '@/components/buttons/HeaderNotifBtns'
import SearchBar, { SearchBarMobile } from '@/components/SearchBar'
import { messageNotificationIcon, notificationIcon, plusIcon } from '@/helpers/svgs'
import React from 'react'

export default function CampaignsHeader() {
    return (
        <div>
            <header className='hidden minDesktop:flex justify-between'>
                <h3 className='text-primary text-[31px] font-medium page-header'>Campaigns</h3>
                <SearchBar />
                <HeaderNotifBtns />
            </header>

            {/* Mobile Header */}
            <header className='pr-1'>
                <div className='minDesktop:hidden flex justify-between'>
                    <div className='rounded-md bg-[url("/images/think.png")] bg-cover h-8 w-8'></div>
                    <h3 className='text-primary font-medium'>Campaigns</h3>
                    <HeaderNotifBtns />
                </div>
                <SearchBarMobile />
            </header>
        </div>
    )
}
