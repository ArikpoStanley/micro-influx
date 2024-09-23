import React from "react";

import { Button } from "@/components/buttons";
import { InputField } from "@/components/inputs";
import { Heading } from "@/components/texts";
import Badge from "@/components/texts/Badge";

import FormSelect from "../FormSelect";

type OverviewFormProps = {
  onClick?: () => void;
};

function OverviewForm({ onClick }: OverviewFormProps) {
  return (
    <form className="text-whiteDarker">
      <div className="">
        <p className="font-medium text-whiteDark"> Overview</p>
        <Heading className="py-2 text-[18px] font-medium">
          Let’s Start with a strong title and campaign type.
        </Heading>
        <p className="text-base font-normal">
          This helps your job post stand out to the right candidates. it’s the
          first thing they’ll see, so make it count!
        </p>
      </div>

      <div className="mb-6 mt-6 flex flex-col gap-4">
        <InputField
          label="Campaign Title*"
          placeholder="Enter your campaign title here"
        />
        <FormSelect
          label="Campaign Type*"
          placeholder="Enter your campaign title here"
          options={[]}
        />
      </div>
      <Badge className="mb-10 text-start text-sm font-medium">
        We would match you with candidate that specialize in your Campaign
        category
      </Badge>

      <Button onClick={onClick}>Next</Button>
    </form>
  );
}

export default OverviewForm;
