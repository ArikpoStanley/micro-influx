import React from "react";

import { Button } from "@/components/buttons";
import { Heading } from "@/components/texts";
import Badge from "@/components/texts/Badge";
import { HiOutlineLightBulb } from "react-icons/hi";
import FormSelect from "../FormSelect";
import FormTextArea from "../FormTextArea";

type DescriptionFormProps = {
  onClick?: () => void;
};

function BulbIcon() {
  return (
    <div className="grid size-5 place-content-center rounded-full bg-blueDarker">
      <HiOutlineLightBulb className="text-white" />{" "}
    </div>
  );
}
function DescriptionForm({ onClick }: DescriptionFormProps) {
  return (
    <form className="text-[#999999] lg:w-full ipadPro:w-[55.25vw] ipadAir:w-full ipadMini:w-[65vw] ipadMiniAbove:p-5">
      <div className="">
        <p className="font-medium ">Description</p>
        <Heading className="py-2 text-[18px] font-medium">
          Let’s Start with a strong title and campaign type.
        </Heading>
        <p className="text-base font-normal text-[#595959]">
          This helps your job post stand out to the right candidates. it’s the
          first thing they’ll see, so make it count!
        </p>
      </div>

      <div className="mb-6 mt-6 flex flex-col gap-4">
        <FormTextArea
          label="Goals and Objectives*"
          placeholder="Enter your campaign title here"
          rows={6}
        />
        <FormSelect
          label="Search or add up to 10 skills"
          placeholder="Enter Goals and Objectives here"
          options={[]}
        />
      </div>
      <Badge className="mb-10 text-start text-sm font-medium" icon={<BulbIcon />}>
        For the best results, add 3-5 skills
      </Badge>
      <div className="flex gap-4">
        <Button onClick={onClick} variant="white">
          Back
        </Button>
        <Button onClick={onClick}>Next</Button>
      </div>
    </form>
  );
}

export default DescriptionForm;
