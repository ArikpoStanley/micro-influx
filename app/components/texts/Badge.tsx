import React from 'react'
import { cn } from '@/helpers/utility'

type LabelProps = {
    className?: string,
    children: React.ReactNode,
    variant?: 'blueLight' | 'blueDarker' | 'pinkLight' | 'cyanLight',
}

function Label({ children, className, variant='blueLight' }: LabelProps) {
    return (
        <div className={cn('py-[6px] px-3 rounded-lg flex justify-center items-center text-center text-base', {
            "bg-blueDarker text-white": variant === 'blueDarker',
            'bg-blueLight text-blueDarker': variant === 'blueLight',
            'bg-pinkLight text-error': variant === 'pinkLight',
            'bg-cyanLight text-cyanNormal': variant === 'cyanLight'
        }, className)}>{children}</div>
    )
}

export default Label