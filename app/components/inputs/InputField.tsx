import React, { InputHTMLAttributes } from 'react'

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
}

function InputField({ label, ...props }: InputFieldProps) {
  return (
    <div>
      <label htmlFor="">{label}</label>
      <input type="text" {...props} />
    </div>
  )
}

export default InputField