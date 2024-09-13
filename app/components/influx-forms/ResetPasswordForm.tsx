import React from 'react'
import { InputField, PasswordField } from '../inputs'
import { Button } from '../buttons'

function ResetPasswordForm() {
    return (
        <form className="space-y-[30px] mb-[20px]">
            <div className="flex flex-col gap-[4px]">
                <PasswordField label='New Password*' labelClass='text-[14px] md:text-[16px] font-medium' placeholder='Enter your password' />
            </div>
            <div className="flex flex-col gap-[4px]">
                <PasswordField label='Confirm New Password*' labelClass='text-[14px] md:text-[16px] font-medium'  placeholder='Enter your password' />
            </div>
            <Button>Reset Password</Button>
        </form>
    )
}

export default ResetPasswordForm