import React, { ButtonHTMLAttributes } from 'react'

type GoogleAuthButtonProps = ButtonHTMLAttributes<HTMLButtonElement> 

function GoogleAuthButton({ ...props }: GoogleAuthButtonProps) {
    return (
        <button {...props}/>
    )
}

export default GoogleAuthButton