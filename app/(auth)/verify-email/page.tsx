"use client";
import { Button } from "@/components/buttons";
import { InputField } from "@/components/inputs";
import { CustomLink } from "@/components/texts";

import React, { useRef } from "react";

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
        <p className="text-[18px] mb-[10px] font-medium text-primary leading-5">
          Verify Email
        </p>
        <p className="font-normal text-nav">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <form className="space-y-[30px] mb-[20px]">
        <div className="hidden minDesktop:flex items-center gap-2">
          {[...Array(6)].map((_, index) => (
            <React.Fragment key={index}>
              <input
                type="text"
                className="bg-[#FFFFFF] w-14 h-14 text-center text-xs text-[#BFBFBF] border-[0.2px] border-[#BFBFBF] outline-none focus:border-blue-500"
                maxLength={1}
                ref={(el: HTMLInputElement | null): void => {
                  inputRefs.current[index] = el;
                }}
                onChange={(e) => handleChange(index, e)}
                onKeyDown={(e) => handleKeyDown(index, e)}
              />
              {index === 2 && (
                <span className="text-lg inline-block w-4 h-[2px] bg-[#BFBFBF] align-middle"></span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-col gap-[40px]">
          <div className="md:hidden">
          <InputField label="OTP*" placeholder="Enter OTP sent to you here"  type="password"/>
          </div>
          
          <Button>Verify</Button>
        </div>

       
      </form>
      <div className="w-full flex justify-center items-center gap-1 text-center">
        <span className="font-medium text-[14px] text-primary">
          Yet to an email?{" "}
          
        </span>
        <CustomLink href={""} className="text-[#0D99FE] cursor-pointer">
            Resend Email
          </CustomLink>
      </div>
    </>
  );
};

export default Page;
