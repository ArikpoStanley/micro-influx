import { Progress } from 'antd'
import React from 'react'

export default function EditProfileSideInfo() {
  return (
    <div className="col-span-2 my-1 minDesktop:mt-4">
          <div className="flex items-center gap-4 bg-[#E7F5FF] px-4 rounded-2xl p-6 mb-6">
            <Progress strokeColor='#053559' type='circle' percent={75} className='text-primary font-bold' />
            <div className='text-primary'>
              <h4 className='font-bold text-xl mb-2'>Complete Profile Information</h4>
              <p className='text-[13px] font-medium'>New Message: Message Content...New Message: Message</p>
            </div>
          </div>
          <div className='font-medium text-[#0D1821] py-6 px-4 border-b'>
            <p>Personal Information</p>
          </div>
          <div className='font-medium text-[#0D1821] py-6 px-4 border-b'>
            <p>Contact Information</p>
          </div>
        </div>
  )
}
