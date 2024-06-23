'use client'
import React from 'react'
import { Button, GoogleAuthButton } from '../buttons'
import { InputField } from '../inputs'
import { TextField } from '../TextField'
import { CustomLink } from '../texts'

type SignUpFormProps = {
    company?: boolean
}

function SignUpForm({ company }: SignUpFormProps) {
    return (
        <form>
            <div>
                <GoogleAuthButton>Sign up with Google</GoogleAuthButton>
            </div>
            <div className="flex justify-center items-center my-4">
                <p className="text-[#0D1821]">OR</p>
            </div>
            <form className="space-y-[30px] mb-[20px] w-full">
                <div className="flex gap-2">
                    <InputField label="First Name*" placeholder="Enter your First name here" />
                    <InputField label="Last Name*" placeholder="Enter your last name here" />
                </div>
                <InputField label="Email*" placeholder="Enter your Email" />

                {company ? (<>
                    <InputField label="Company Name*" placeholder="Enter your Company Name" />
                </>) : null}
                <div className="flex flex-col gap-2">
                    <label className="font-medium text-base text-blueDarker">
                        Password*
                    </label>
                    <TextField
                        placeholder="Enter your password"
                        icon="eye"
                        type="password"
                    />
                    <div className="w-full flex justify-end">
                        <CustomLink href='/forgot-password' className="text-blueDarker">Forgot Password?</CustomLink>
                    </div>
                </div>
                <div className="mt-10">
                    <Button>Sign Up </Button>
                </div>
            </form>
            <div className="w-full text-center">
                <span className="font-normal text-base text-primary">Already have an Account? <CustomLink href='/sign-in'>Log In</CustomLink></span>
            </div>
        </form>
    )
}

export default SignUpForm