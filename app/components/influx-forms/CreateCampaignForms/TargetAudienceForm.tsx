import Image from "next/image";
import React from "react";

import { GoDotFill } from "react-icons/go";
import { HiOutlineLightBulb } from "react-icons/hi";

import { Button } from "@/components/buttons";
import { InputField, RadioButton } from "@/components/inputs";
import { Heading } from "@/components/texts";
import Badge from "@/components/texts/Badge";

import UKflag from "../../../../public/images/flags/uk.png";
import FormSelect from "../FormSelect";
import FormTextArea from "../FormTextArea";

type TargetAudienceFormProps = {
  onClick?: () => void;
};
const preferredChannles = [
  "Tech Enthusiasts",
  "Early tech Adopters",
  "Gadget lovers",
];

function TargetAudienceForm({ onClick }: TargetAudienceFormProps) {
  const selectedCountries: string[] = [
    "United Kingdom",
    "India",
    "Israel",
    "Turkey",
    "South Africa",
  ];

  function handleDeselect(item: string) {
    selectedCountries.filter((selectedCountry) => {
      return selectedCountry !== item;
    });
  }

  function BulbIcon() {
    return (
      <div className="grid size-5 place-content-center rounded-full bg-blueDarker">
        <HiOutlineLightBulb className="text-white" />{" "}
      </div>
    );
  }

  return (
    <form className="text-whiteDarker">
      <div className="mb-6">
        <p className="font-medium text-whiteDark">Target audience</p>
        <Heading className="py-2 text-[18px] font-medium">
          In ornare venenatis quam sodales tincidunt malesuada.
        </Heading>
        <p className="text-base font-normal">
          Dui purus urna iaculis quam quam. Nibh habitant nec tristique maecenas
          mauris. Lorem interdum orci eget elementum ac in.
        </p>{" "}
      </div>

      <div className="mb-6 mt-6 flex flex-col gap-4">
        <InputField
          label="Number of Influencers Needed *"
          placeholder="Enter the number of influencers needed for this campaign"
        />
      </div>
      <div className="mb-6 mt-6 flex flex-col gap-4 md:flex-row">
        <InputField label="Campaign Budget *" placeholder="Enter your budget" />
        <div>
          <div className="flex gap-2">
            <RadioButton
              name="campaignBudget"
              label="Per Influencer"
              className="size-4 border checked:border-[4px]"
            />
            <RadioButton
              name="campaignBudget"
              label="Entire Project"
              className="size-4 border checked:border-[4px]"
            />
          </div>
        </div>
      </div>
      <div className="mb-4 flex items-center gap-[6px]">
        <input
          type="checkbox"
          name=""
          id=""
          className="size-4 cursor-pointer appearance-none rounded border border-blueDarker"
        />
        <label className="text-base font-medium text-blueDarker">
          Any additional perks for this campaigns?
        </label>
      </div>

      <Heading className="text-sm font-medium">Selected Countries</Heading>
      <div className="mt-4">
        <InputField placeholder="Enter other preferred channels here" />
        <div className="mt-2 flex flex-wrap gap-2">
          {preferredChannles.map((channel, idx) => (
            <p
              key={idx}
              className="flex items-center gap-2 text-sm font-normal text-blueDarker"
            >
              <GoDotFill />
              {channel}
            </p>
          ))}
        </div>
      </div>
      <Badge className="mt-4 text-sm" icon={<BulbIcon />}>
        Enter a description then click on enter to save
      </Badge>
      <div className="mt-10 flex gap-4">
        <Button onClick={onClick} variant="white">
          Back
        </Button>
        <Button onClick={onClick}>Next</Button>
      </div>
    </form>
  );
}

export default TargetAudienceForm;
