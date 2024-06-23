'use client'
import React from 'react'

type SignupRadioButtonProps = {
    title: string
    description: string
}

function SignupRadioButton({ title, description }: SignupRadioButtonProps) {
    return (
        <div className="flex flex-col gap-[4px] hover:cursor-pointer">
            <div className=" flex items-center gap-8 border-[1px] rounded-lg h-28 p-4">
                <input type="radio" className=" accent-primary" />
                <div >
                    <p className="font-medium text-base text-[#053559]">
                        {title}
                    </p>
                    <p>
                        {description}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default SignupRadioButton