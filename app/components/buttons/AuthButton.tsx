import React from 'react'
import { ButtonOptionProps } from '@/types'

type ButtonStyleOptions = {
  primary: string;
  outline: string;
  secondary: string;
};

const ButtonStyles: ButtonStyleOptions = {
  primary: 'bg-primary',
  outline: 'border border-white',
  secondary: 'bg-secondary',
}

export default function AuthButton({options}: {options: ButtonOptionProps}) {
  return (
    <a href={options.path} className={`${ButtonStyles[options.type]} py-3 min-w-32 flex justify-center rounded-full text-white`}>{options.name}</a>
  )
}
