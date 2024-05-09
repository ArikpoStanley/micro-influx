import { messageNotificationIcon, notificationIcon } from '@/app/helpers/svgs'
import React from 'react'

export default function DashboardHeader() {
  return (
    <header className='flex justify-between'>
        <h3 className='text-primary text-[31px] font-medium'>Dashboard</h3>
        <div className='flex gap-6'>
          <button>
            {messageNotificationIcon()}
          </button>
          <button>
            {notificationIcon()}
          </button>
        </div>
      </header>
  )
}
