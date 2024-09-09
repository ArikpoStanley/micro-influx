import React from 'react'
import { Input } from 'antd'

const { TextArea } = Input;

interface InputProps {
    name?: string;
    value?: string;
    placeholder?: string;
    label: string;
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    rows?: number;
}

export default function FormTextArea(props: InputProps) {
  return (
    <div>
        <p className='font-medium text-primary mb-2'>{props.label}</p>
        <TextArea onChange={props.onChange} rows={props.rows} value={props.value} className='h-[50px] w-full' name={props.name} placeholder={props.placeholder} />
    </div>
  )
}
