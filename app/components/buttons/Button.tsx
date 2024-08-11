'use client'
import React, { ButtonHTMLAttributes } from 'react'
import { cn } from '@/helpers/utility'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    className?: string,
    children: React.ReactNode,
    variant?: 'blue' | 'white' | 'pink' | 'disabled',
}

function Button({ children, className, variant = 'blue', ...props }: ButtonProps) {
    return (
        <button {...props} className={cn('py-3 px-6 rounded-[8px] font-medium text-base transition ease-in duration-200 text-white w-full',
            {
                "bg-blueDarker hover:bg-navyBlueNormal": variant === 'blue',
                'bg-white text-blueDarker border border-blueDarker hover:bg-whiteDark': variant === 'white',
                'bg-pinkNormal rounded-[32px] hover:bg-pinkDark': variant === 'pink',
                'bg-whiteDark hover:cursor-not-allowed': variant === 'disabled'
            }
            ,
            className)}>
            {children}
        </button>
    )
}

export default Button