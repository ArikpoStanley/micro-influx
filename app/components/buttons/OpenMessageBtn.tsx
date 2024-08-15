import React, { ReactNode } from 'react';

interface OpenMessageButtonProps {
  children: ReactNode;
}

export  function OpenMessageButton({ children }: OpenMessageButtonProps) {
  return (
    <div className='bg-primary flex items-center justify-center border w-[] minDesktop:h-[34px] minDesktop:w-[134px] border-white text-white py-3 px-6 rounded-lg minDesktop:text-nowrap'>
      {children}
    </div>
  );
}
type Props = {
  text: string;
  userType?: 'brand' | 'influencer';
  onClick: () => void;
}

export default function SquareButton(props: Props) {
  return (
    <button onClick={props.onClick} className={`bg-primary w-full flex items-center justify-center font-medium minDesktop:text-white rounded-lg ${props.userType === 'brand' ? 'border border-white py-1 px-4 bg-white text-primary minDesktop:bg-primary minDesktop:text-white' : 'py-3 px-6'}`}>{props.text}</button>
  )
}
