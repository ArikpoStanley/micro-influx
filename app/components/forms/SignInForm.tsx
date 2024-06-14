'use client'
import React from 'react'
import { Button, GoogleAuthButton } from '../buttons'
import { InputField } from '../inputs'
import { TextField } from '../TextField'
import { CustomLink } from '../texts'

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
                    <label className="font-medium text-base text-[#053559]">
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
                    <Button>Login </Button>
                </div>
            </form>
            <div className="w-full text-center">
                <span className="font-normal text-base text-primary">Don&apos;t have an Account? <CustomLink href='/sign-up'>Sign up</CustomLink></span>
            </div>
        </form>
    )
}

export default SignInForm