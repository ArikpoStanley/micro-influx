import { ButtonOptionProps } from '@/types'
import React from 'react'

export default function EditBtn({options}: {options: ButtonOptionProps}) {
  return (
    <div className='bg-primary flex gap-2 items-center justify-center text-white py-2 px-3 rounded-md'>
        <div>{options.icon}</div>
        <p>Edit Profile</p>
    </div>
  )
}
