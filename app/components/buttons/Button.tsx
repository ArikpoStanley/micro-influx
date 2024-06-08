import React, { ButtonHTMLAttributes, Children } from 'react'
import { twMerge } from 'tailwind-merge'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    className?: string
    children: string
}

function Button({ children, className, ...props }: ButtonProps) {
    return (
        <button {...props} className={twMerge('py-5 px-6 rounded-[8px] text-[16px] bg-[#053559] font-medium text-[#DBF0FF] w-full', className)}>
            {children}
        </button>
    )
}

export default Button