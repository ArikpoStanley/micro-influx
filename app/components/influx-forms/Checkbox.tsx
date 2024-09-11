import { Checkbox } from 'antd';
import React from 'react'
import Image from 'next/image';

interface Props {
  label: string;
  imagePath?: string;
}

export default function CustomCheckbox(props: Props) {
  return (
    <Checkbox className="flex items-center w-full">
      <Image
        src={props.imagePath || '/images/heroImg.png'}
        alt={props.label}
        className="w-6 h-4 mx-2 rounded-sm"
        width={24} 
        height={16}
      />
      <p className='text-[16px] text-navyBlueNormal'>{props.label}</p>
    </Checkbox>
  )
}
