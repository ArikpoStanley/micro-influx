'use client'
import React from 'react'

type SignupRadioButtonProps = {
    title: string
    description: string,
    name: string,
}

function SignupRadioButton({ title, description, name }: SignupRadioButtonProps) {
    return (
        <div>
        <input id={title} type="radio" className="hidden peer" name={name} />
        <label htmlFor={title} className="flex flex-col gap-[4px] hover:cursor-pointer m-0">
            <div className=" flex items-center gap-8 border-[1px] rounded-lg h-28 p-4">
                <div className='w-[32px] h-[32px] border-primary border-[2px] rounded-full flex-shrink-0 flex items-center justify-center overflow-hidden'>
                    <span className="w-[20px] h-[20px] rounded-full bg-primary block radio-indicator"></span>
                </div>
                <div >
                    <p className="font-medium text-base text-[#053559]">
                        {title}
                    </p>
                    <p>
                        {description}
                    </p>
                </div>
            </div>
        </label>
        </div>
    )
}

export default SignupRadioButton
