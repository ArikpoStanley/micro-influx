import React from 'react'
import { cn } from '@/helpers/utility'
import { IoMdClose } from "react-icons/io";

type BadgeProps = {
    className?: string,
    children: React.ReactNode,
    variant?: 'blueLight' | 'blueDarker' | 'pinkLight' | 'cyanLight',
    type?: 'deselect',
    onCancel?: () => void,
    icon?: React.ReactNode,
}

function Badge({ children, className, type, onCancel, icon, variant = 'blueLight' }: BadgeProps) {
    return (
        <div className={cn('py-[6px] px-3 rounded-lg flex justify-between items-center text-center text-base h-[34px]', {
            "bg-blueDarker text-white": variant === 'blueDarker',
            'bg-blueLight text-blueDarker': variant === 'blueLight',
            'bg-pinkLight text-error': variant === 'pinkLight',
            'bg-cyanLight text-cyanNormal': variant === 'cyanLight',
            'border border-blueDarker': type === 'deselect'
        }, className)}>
            {icon && (icon)}
            <div className='mx-2'>
                {children}
            </div>
            {type === 'deselect' && (<IoMdClose className='size-4 hover:cursor-pointer' onClick={onCancel} />)}
        </div>
    )
}

export default Badge