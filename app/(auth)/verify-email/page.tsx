'use client'
import { Button } from "@/components/buttons";
import { CustomLink } from "@/components/texts";
import React, { useRef } from "react";

const Page: React.FC = () => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    if (value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && index > 0 && event.currentTarget.value.length === 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div>
      <header className="mb-[50px]">
        <p className="text-[32px] mb-[10px] text-primary font-primary font-semibold">
          Verify Email
        </p>
        <p className="max-w-[391px] font-normal text-primary">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <form className="space-y-[30px] mb-[20px]">
        <div className="flex items-center gap-2">
          {[...Array(6)].map((_, index) => (
            <React.Fragment key={index}>
              <input
                type="text"
                className="bg-[#FFFFFF] w-10 h-10 text-center text-xs text-[#BFBFBF] border-[1px] border-[#BFBFBF] outline-none focus:border-blue-500"
                maxLength={1}
                ref={(el: HTMLInputElement | null): void => { (inputRefs.current[index] = el) }}
                onChange={(e) => handleChange(index, e)}
                onKeyDown={(e) => handleKeyDown(index, e)}
              />
              {index === 2 && <span className="text-lg inline-block w-4 h-[2px] bg-[#BFBFBF] align-middle"></span>}
            </React.Fragment>
          ))}
        </div>
        <Button>Verify</Button>
      </form>
      <div className="w-full text-center">
        <span className="font-medium text-[14px] text-primary">
          Yet to an email? <CustomLink href={''} className="text-[#0D99FE] cursor-pointer">Resend Email</CustomLink>
        </span>
      </div>
    </div>
  );
};

export default Page;
