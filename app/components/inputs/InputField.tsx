import React, { InputHTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string,
  labelClass?: string,
  inputClass?: string
}

function InputField({ inputClass, labelClass, label, ...props }: InputFieldProps) {
  return (
    <div className='flex flex-col gap-2'>
      <label htmlFor="" className={twMerge('text-[#053559] font-medium text-[16px]', labelClass)}>{label}</label>
      <input type="text" {...props} className={twMerge('rounded-[8px] px-3 py-[18px] border border-[#BFBFBF]', inputClass)} />
    </div>
  )
}

export default InputField