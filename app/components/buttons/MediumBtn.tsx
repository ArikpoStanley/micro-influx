import React from 'react'
import { ButtonOptionProps } from '@/types'

export default function MediumBtn({options}: {options: ButtonOptionProps}) {
  return (
    <a href={options.path} className={`bg-${options.type} py-3 w-[212px] flex justify-center rounded-full text-white`}>
      {options.icon && <div>{options.icon}</div>}
      <p>{options.name}</p>
    </a>
  )
}
