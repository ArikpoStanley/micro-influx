import React from 'react'

interface ButtonProps {
    label: string;
    type: "fill" | "outline";
    onClick: () => void;
}

export default function FormSubmitBtn(props: ButtonProps) {
    return (
        <button className={`${props.type === 'fill' ? 'bg-primary text-white hover:bg-white hover:text-primary border border-primary' : 'bg-white text-primary border-primary border hover:bg-primary hover:text-white'} font-medium flex items-center justify-center w-full py-3 rounded-lg`} onClick={props.onClick}>{props.label}</button>
    )
}
