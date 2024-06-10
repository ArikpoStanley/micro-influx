import { TextField } from "@/components/TextField";
import { Button, GoogleAuthButton } from '@/components/buttons'
import { InputField } from '@/components/inputs'
import React from "react";

function page() {
    return (
        <div>
            <header className="mb-[50px]">
                <p className="text-[32px] mb-[10px] text-primary font-primary font-semibold">
                    Log In
                </p>
                <p className="max-w-[391px] font-normal text-primary ">
                    Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
                    rhoncus neque tortor euismod in sed.
                </p>
            </header>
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
                        <p className="text-[#053559] text-base font-medium">Forgot Password?</p>
                    </div>
                </div>
                <div className="mt-10">
                    <Button>Login </Button>
                </div>
            </form>
            <div className="w-full text-center">
                <span className="font-normal text-base text-primary">Don&apos;t have an Account? <strong className="text-[#0D99FE] font-medium text-base cursor-pointer">Sign up</strong></span>
            </div>
        </div>
    );
}

export default page;
