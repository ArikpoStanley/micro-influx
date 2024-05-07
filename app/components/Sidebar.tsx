import React from 'react'
import Logo from './logo'
import Image from 'next/image'

export default function Sidebar() {
  return (
    <div className='p-10'>
      <div>
        <Logo />
        <div className='flex'>
          <div>
            <Image src='/images/Profile.png' height={48} width={48} className='rounded-[10px]' alt='User Avatar' />
            <div></div>
          </div>
        </div>
      </div>
    </div>
  )
}
