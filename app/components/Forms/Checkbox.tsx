import { Checkbox } from 'antd';
import React from 'react'

interface Props {
    label: string;
    imagePath?: string;
}

export default function CustomCheckbox(props: Props) {
  return (
    <Checkbox className="flex items-center w-full">
        <img src={props.imagePath} alt={props.label} className="w-6 h-4 mx-2 rounded-sm" />
        <p className='text-[16px] text-[#0D1821]'>{props.label}</p>
    </Checkbox>
  )
}
