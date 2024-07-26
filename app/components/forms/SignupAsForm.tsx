
"use client"
import React from 'react'
import { Button, SignupRadioButton } from '../buttons'
import { CustomLink } from '../texts'
import { ROUTES } from '@/routes'

function SignupAsForm() {
    return (
        <form>
            <p className='text-[#053559]'>
                Sign Up as a:
            </p>
            <div className="space-y-[30px] mb-[20px]">
                <SignupRadioButton title="Influencer" description='Shine in the spotlight and showcase your talents.' />
                <SignupRadioButton title="Brand" description='Unlock a world of opportunities to expand your reach and elevate your presence.' />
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
