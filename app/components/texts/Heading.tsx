import React from 'react'
import { twMerge } from 'tailwind-merge'

type HeadingProps = {
    children: string,
    className?: string
}

function Heading({ children, className }: HeadingProps) {
    return (
        <p className={twMerge("font-medium sfPro-display text-blueDarker text-[25px] ", className)}>{children}</p>
    )
}

export default Heading