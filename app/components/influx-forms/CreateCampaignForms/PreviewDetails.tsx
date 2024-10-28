import { useState, ChangeEvent } from 'react';

import { Button } from "@/components/buttons";
import { InputField } from "@/components/inputs";
import { Heading } from "@/components/texts";
import Badge from "@/components/texts/Badge";
import { UploadIcon, ShiningBulb } from '@/helpers/svgs';

import FormSelect from "../FormSelect";

type PreviewDetailsProps = {
  onClick?: () => void;
};

function PreviewDetails({ onClick }: PreviewDetailsProps) {
  return (
    <div className="flex flex-col text-[#999999] w-full">
    <div className='flex mb-12 flex-row items-center bg-[#E7F5FF] p-1 rounded-[8px]'>
    <ShiningBulb />
    <Badge className="justify-between leading-[14px] text-start md:text-[14px] lg:text-[14px] text-[10px] font-medium px-0">
      We would match you with candidate that specialize in your Campaign
      category
    </Badge>
    </div>

    <div className="">
      <p className="font-medium "> Overview</p>
      <Heading className="py-2 text-[25px] font-medium">
        Let’s Start with a strong title and campaign type.
      </Heading>
      <p className="text-[14px] lg:text-[16px] font-normal text-[#595959]">
        This helps your job post stand out to the right candidates. it’s the
        first thing they’ll see, so make it count!
      </p>
    </div>

 
    

    <Button onClick={onClick}>Publish Campaign</Button>
  </div>
  )
}

export default PreviewDetails