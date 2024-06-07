import React, { ButtonHTMLAttributes } from 'react'

type GoogleAuthButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    text: string
}

function GoogleAuthButton({ text, ...props }: GoogleAuthButtonProps) {
    return (
        <button {...props}>{text}</button>
    )
}

export default GoogleAuthButton