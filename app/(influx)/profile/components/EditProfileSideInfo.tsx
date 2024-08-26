import CircularProgressBar from '@/components/ProgressBars/CircularProgressBar'
import React from 'react'

type Props = {
  userType: 'brand' | 'influencer';
};

const sideOptions = {
  brand: [
    'Personal Information',
    'Contact Information',
  ],
  influencer: [
    'Personal Information',
    'Account Details',
    'Skills',
    'Active Accounts',
    'Previous Collaboration',
    'Rate Card',
  ],
}

export default function EditProfileSideInfo(props: Props) {
  return (
    <div className="hidden midDesktop:block col-span-2 my-1 midDesktop:mt-4">
      <div className="flex items-center gap-4 bg-blueLight px-4 rounded-2xl p-6 mb-6 shadow">
        <CircularProgressBar percent={75} />
        <div className='text-primary'>
          <h4 className='font-bold text-xl mb-2'>Complete Profile Information</h4>
          <p className='text-[13px] font-medium'>New Message: Message Content...New Message: Message</p>
        </div>
      </div>
      {sideOptions[props.userType].map((option, index) => (
        <div key={index} className='font-medium text-navyBlueNormal py-6 px-4 border-b flex justify-between'>
          <p>{option}</p>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 6L15 12L9 18" stroke="#0D1821" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      ))}
    </div>
  )
}
