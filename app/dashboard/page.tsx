import React from 'react'
import RootLayout from '../layout'
import Sidebar from '../components/Sidebar'

export default function dashboard() {
  return (
    <RootLayout>
      <div className='mx-auto w-full'>
        <Sidebar />
      </div>
    </RootLayout>
  )
}
