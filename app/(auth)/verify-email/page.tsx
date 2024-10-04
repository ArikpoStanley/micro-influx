"use client";

import React, { useRef } from "react";

import { Button } from "@/components/buttons";
import { InputField } from "@/components/inputs";
import { CustomLink } from "@/components/texts";

const Page: React.FC = () => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (
    index: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { value } = event.target;
    if (value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (
      event.key === "Backspace" &&
      index > 0 &&
      event.currentTarget.value.length === 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <>
      <header className="mb-[40px]">
        <p className="mb-[10px] text-[18px] font-medium leading-5 text-primary">
          Verify Email
        </p>
        <p className="text-nav font-normal">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <form className="mb-[20px] space-y-[30px]">
        <div className="hidden items-center gap-2 minDesktop:flex">
          {[...Array(6)].map((_, index) => (
            <React.Fragment key={index}>
              <input
                type="text"
                className="h-14 w-14 border-[0.2px] border-[#BFBFBF] bg-[#FFFFFF] text-center text-xs text-[#BFBFBF] outline-none focus:border-blue-500"
                maxLength={1}
                ref={(el: HTMLInputElement | null): void => {
                  inputRefs.current[index] = el;
                }}
                onChange={(e) => handleChange(index, e)}
                onKeyDown={(e) => handleKeyDown(index, e)}
              />
              {index === 2 && (
                <span className="inline-block h-[2px] w-4 bg-[#BFBFBF] align-middle text-lg"></span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-col gap-[40px]">
          <div className="md:hidden">
            <InputField
              label="OTP*"
              placeholder="Enter OTP sent to you here"
              type="password"
            />
          </div>

          <Button className="text-whiteLight">Verify</Button>
        </div>
      </form>
      <div className="flex w-full items-center justify-center gap-1 text-center">
        <span className="text-[14px] font-medium text-primary">
          Yet to an email?{" "}
        </span>
        <CustomLink href={""} className="cursor-pointer text-[#0D99FE]">
          Resend Email
        </CustomLink>
      </div>
    </>
  );
};

export default Page;
