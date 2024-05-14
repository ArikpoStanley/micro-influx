import React from 'react'
import { ButtonOptionProps } from '@/types'

export default function AuthButton({options}: {options: ButtonOptionProps}) {
  return (
    <a href={options.path} className={`bg-${options.type} py-3 w-[140px] flex justify-center rounded-full text-white`}>{options.name}</a>
  )
}
