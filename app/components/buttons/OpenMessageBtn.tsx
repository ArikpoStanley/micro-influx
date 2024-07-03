import React, { ReactNode } from 'react';

interface OpenMessageButtonProps {
  children?: ReactNode;
}

export default function OpenMessageButton({ children }: OpenMessageButtonProps) {
  return (
    <div className='bg-primary flex items-center justify-center text-white py-3 px-6 rounded-lg'>
      {children}
    </div>
  );
}
