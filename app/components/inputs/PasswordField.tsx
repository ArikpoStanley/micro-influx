'use client'

import React, { Fragment, InputHTMLAttributes, useState } from 'react'
import { cn } from '@/helpers/utility'
import { HiMiniLockOpen, HiMiniLockClosed } from "react-icons/hi2";

type PasswordFieldProps = InputHTMLAttributes<HTMLInputElement> & {
    label?: string,
    labelClass?: string,
    inputClass?: string
    hasError?: boolean
    helperText?: string
}

function PasswordField({ inputClass, labelClass, helperText, label, hasError, ...props }: PasswordFieldProps) {
    const [showPassword, setShowPassword] = useState(false);
    const toggleVisibility = () => {
        setShowPassword((prevState) => !prevState);
    };
    const handleBlur = () =>{
        setShowPassword(false)
    }
    const renderIcon = () => {
        return (
            <div onClick={toggleVisibility} className="cursor-pointer">
                {showPassword ? (
                    <HiMiniLockOpen />
                ) : (
                    <HiMiniLockClosed />
                )}
            </div>
        );
        return null;
    }; return (
        <div className='flex flex-col gap-2'>
            <label htmlFor="" className={cn('text-[#053559] font-medium text-[16px]', labelClass)}>{label}</label>
            <div className="relative w-full">
                <input
                    type={showPassword ? "text" : "password"}
                    onBlur={handleBlur}
                    {...props} className={cn('rounded-[8px] px-3 py-3 border focus:outline-none focus:ring-[0.2px] border-whiteDark focus:ring-blueDarker focus:border-blueDarker text-blueDarker w-full',
                        {
                            "border-error placeholder-pinkLight focus:border-error focus:ring-[0.2px] focus:ring-error": hasError,
                        },
                        inputClass)} />
                <div
                    className={`absolute top-1/2 right-5 transform -translate-y-1/2`}
                >
                    {renderIcon()}
                </div>
            </div>

            {!!hasError && (
                <Fragment>
                    <p className='text-error text-sm'>{helperText}</p>
                </Fragment>
            )}
        </div>
    )
}

export default PasswordField