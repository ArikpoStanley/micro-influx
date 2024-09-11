import React from 'react'
import Image from 'next/image';

interface Props {
  label: string;
  imagePath?: string;
}

export default function CustomSelectLabel(props: Props) {
  return (
    <div className="flex items-center">
      <Image
        src={props.imagePath || '/images/heroImg.png'}
        alt={props.label}
        className="w-6 h-4 mx-2 rounded-sm"
        width={24}  
        height={16} 
      />
      <p className='text-[16px] text-navyBlueNormal'>{props.label}</p>
    </div>
  )
}
