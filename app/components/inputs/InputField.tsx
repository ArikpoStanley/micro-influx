import React, { Fragment, InputHTMLAttributes } from 'react'
import { cn } from '@/helpers/utility'

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string,
  labelClass?: string,
  inputClass?: string
  hasError?: boolean
  helperText?: string
}

function InputField({ inputClass, labelClass, helperText, label, hasError, ...props }: InputFieldProps) {
  return (
    <div className='flex flex-col gap-2'>
      <label htmlFor="" className={cn('text-[#053559] font-medium text-[16px]', labelClass)}>{label}</label>
      <input type="text" {...props} className={cn('rounded-[8px] px-3 py-3 border focus:outline-none focus:ring-[0.2px] transition ease-in duration-200 border-whiteDark focus:ring-blueDarker focus:border-blueDarker text-blueDarker',
        {
          "border-error placeholder-pinkLight focus:border-error focus:ring-[0.2px] focus:ring-error": hasError,
        },
        inputClass)} />
      {!!hasError && (
        <Fragment>
          <p className='text-error text-sm'>{helperText}</p>
        </Fragment>
      )}
    </div>
  )
}

export default InputField