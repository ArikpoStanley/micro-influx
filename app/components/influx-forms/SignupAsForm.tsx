
"use client"
import React from 'react'
import { Button, SignupRadioButton } from '../buttons'
import { CustomLink } from '../texts'
import { ROUTES } from '@/routes'

function SignupAsForm() {
    return (
        <form>
            <p className='font-medium text-[16px] text-[#053559] mb-3'>
                Sign Up as a:
            </p>
            <div className="flex flex-col gap-10 mb-[20px]">
                <div className='flex flex-col gap-4'>
                <SignupRadioButton title="Brand" description='Unlock a world of opportunities to expand your reach and elevate your presence.' name={'signUp'} />
                <SignupRadioButton title="Influencer" description='Shine in the spotlight and showcase your talents.' name={'signUp'} />
                </div>
                <div>
                    <Button>Continue</Button>
                </div>
            </div>
            <div className="w-full text-center">
                <span className="font-normal text-base text-primary">Already have an Account? <CustomLink href={ROUTES.LOGIN}>Log In</CustomLink></span>
            </div>
        </form>
    )
}

export default SignupAsForm
