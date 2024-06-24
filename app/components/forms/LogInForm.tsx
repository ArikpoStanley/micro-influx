'use client'
import React from 'react'
import { Button, GoogleAuthButton } from '../buttons'
import { InputField, PasswordField } from '../inputs'
import { TextField } from '../TextField'
import { CustomLink } from '../texts'
import { ROUTES } from '@/routes'

function SignInForm() {
    return (
        <form>
            <div>
                <GoogleAuthButton>Sign in with Google</GoogleAuthButton>
            </div>
            <div className="flex justify-center items-center my-4">
                <p className="text-[#0D1821]">OR</p>
            </div>
            <form className="space-y-[30px] mb-[20px]">
                <div className="flex flex-col gap-[4px]">
                    <InputField label="Email*" placeholder="Enter your email" />
                </div>
                <div className="flex flex-col gap-2">
                    <PasswordField label='Password*' placeholder="Enter your password" />
                    <div className="w-full flex justify-end">
                        <CustomLink href={ROUTES.FORGOTPASSWORD} className="text-blueDarker">Forgot Password?</CustomLink>
                    </div>
                </div>
                <div className="mt-10">
                    <Button>Login </Button>
                </div>
            </form>
            <div className="w-full text-center">
                <span className="font-normal text-base text-primary">Don&apos;t have an Account? <CustomLink href={ROUTES.REGISTATION}>Sign up</CustomLink></span>
            </div>
        </form>
    )
}

export default SignInForm