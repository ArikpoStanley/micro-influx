import React from 'react'

interface Props {
    label: string;
    imagePath?: string;
}

export default function CustomSelectLabel(props: Props) {
  return (
    <div className="flex items-center">
        <img src={props.imagePath} alt={props.label} className="w-6 h-4 mr-2 rounded-sm" />
        <p className='text-[16px] text-[#0D1821]'>{props.label}</p>
    </div>
  )
}
