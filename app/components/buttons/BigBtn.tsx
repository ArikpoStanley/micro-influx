import React from 'react'
import { ButtonOptionProps } from '@/types'

export default function BigBtn({options}: {options: ButtonOptionProps}) {
  return (
    <a href={options.path} className={`bg-${options.type} py-4 px-10 w-[212px] flex justify-center rounded-full text-white text-lg font-medium`}>{options.name}</a>
  )
}
