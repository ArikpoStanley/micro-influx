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
      {/* <img src={props.imagePath} alt={props.label} className="w-6 h-4 mx-2 rounded-sm" /> */}
      <Image
        src={props.imagePath || '/images/heroImg.png'}
        alt={props.label}
        className="w-6 h-4 mx-2 rounded-sm"
        width={24}  // 6 * 4 (Tailwind's 'w-6' corresponds to 1.5rem or 24px)
        height={16} // 4 * 4 (Tailwind's 'h-4' corresponds to 1rem or 16px)
      />
      <p className='text-[16px] text-[#0D1821]'>{props.label}</p>
    </Checkbox>
  )
}
