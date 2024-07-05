import React from 'react'
import { twMerge } from 'tailwind-merge'

type HeadingProps = {
    children: string,
    className?: string
}

function Heading({ children, className }: HeadingProps) {
    return (
        <p className={twMerge("font-bold sfPro-display text-blueDarker text-2xl ", className)}>{children}</p>
    )
}

export default Heading