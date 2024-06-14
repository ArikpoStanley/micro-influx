import React, { ButtonHTMLAttributes, Children } from 'react'
import { cn } from '@/helpers/utility'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    className?: string
    children: string
    variant?: 'blue' | 'white'
}

function Button({ children, className, variant = 'blue', ...props }: ButtonProps) {
    return (
        <button {...props} className={cn('py-3 px-6 rounded-[8px] text-base transition ease-in duration-200 ',
            {
                "bg-blueDarker font-medium text-[#DBF0FF] w-full hover:font-bold hover:bg-navyBlueNormal ": variant === 'blue',
                'bg-white text-blueDarker font-medium border border-blueDarker hover:bg-whiteDark hover:font-bold': variant === 'white'

            }
            ,
            className)}>
            {children}
        </button>
    )
}

export default Button