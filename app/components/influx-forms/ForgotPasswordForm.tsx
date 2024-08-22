import { Button } from '@/components/buttons'
import React from 'react'
import { InputField } from '@/components/inputs'
import { CustomLink } from '@/components/texts'
import { ROUTES } from '@/routes'

function ForgotPasswordForm() {
    return (
        <form className="space-y-[30px] mb-[20px]">
            <div className="flex flex-col gap-[4px]">
                <InputField label="Email*" placeholder="Enter your email" />
            </div>
            <Button className='text-lightBlue'>Reset Password</Button>
            <div className='grid place-content-center mt-4'>
                <CustomLink href={ROUTES.LOGIN}>Back to Log In</CustomLink>
            </div>
        </form>)
}

export default ForgotPasswordForm