import { Input } from 'antd'
import React from 'react'

interface InputProps {
    name: string;
    value: string | number;
    placeholder?: string;
    label: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function FormInput(props: InputProps) {
  return (
    <div>
        <p className='font-medium text-primary mb-2'>{props.label}</p>
        <Input onChange={props.onChange} value={props.value} className='h-[50px] border-primary w-full' name={props.name} placeholder={props.placeholder} />
    </div>
  )
}
