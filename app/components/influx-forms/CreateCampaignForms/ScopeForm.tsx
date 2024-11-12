import Image from "next/image";
import React from "react";

import { Button } from "@/components/buttons";
import { RadioButton } from "@/components/inputs";
import { Heading } from "@/components/texts";
import Badge from "@/components/texts/Badge";

import UKflag from "../../../../public/images/flags/uk.png";
import FormSelect from "../FormSelect";

type ScopeFormProps = {
  onClick?: () => void;
};

function ScopeForm({ onClick }: ScopeFormProps) {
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

  return (
    <form className="text-[#999999] ipadPro:w-[55.25vw] ipadAir:w-full ipadMini:w-[65vw] ipadMiniAbove:p-5">
      <div className="mb-6">
        <p className="font-medium ">Scope</p>
        <Heading className="py-2 text-[18px] font-medium">
          Next, estimate the scope of your campaign.
        </Heading>
        <p className="text-base font-normal text-[#595959]">
          These aren’t final answers, but this information hepls us recommend
          the right talent for what you need.
        </p>
      </div>

      <div className="mb-4">
        <Heading className="text-base font-bold">
          How long will your campaign take *
        </Heading>
        <p className="text-sm font-normal text-whiteDarker">
          This won’t restrict any proposal, but will help us match expertise to
          your budget.
        </p>

        <div className="mt-2 flex flex-col gap-2">
          <div className="flex items-start gap-[10px]">
            <RadioButton
              id={""}
              name={"campaignLength"}
              value={""}
              className=""
            />
            <div className="text-navyBlueNormal">
              <label className="text-base font-medium">
                Large{" "}
                <span className="ml-1 text-sm font-normal text-whiteDarker">
                  (1 month or longer)
                </span>{" "}
              </label>
              <p className="text-sm font-normal">
                Longer term or complex campaign
              </p>
            </div>
          </div>
          <div className="flex items-start gap-[10px]">
            <RadioButton
              id={""}
              name={"campaignLength"}
              value={""}
              className=""
            />
            <div className="text-navyBlueNormal">
              <label className="text-base font-medium">
                Medium{" "}
                <span className="ml-1 text-sm font-normal text-whiteDarker">
                  (1-3 weeks)
                </span>{" "}
              </label>
              <p className="text-sm font-normal">
                Regular terms with simple deliverables{" "}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-[10px]">
            <RadioButton
              id={""}
              name={"campaignLength"}
              value={""}
              className=""
            />
            <div className="text-navyBlueNormal">
              <label className="text-base font-medium">
                Small
                <span className="ml-1 text-sm font-normal text-whiteDarker">
                  (1-6 days)
                </span>{" "}
              </label>
              <p className="text-sm font-normal">
                Simple terms with minimal campaign demands
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="mb-4">
        <Heading className="text-base font-bold">
          What level of Influencer would you need? *
        </Heading>
        <p className="text-sm font-normal text-whiteDarker">
          This won’t restrict any proposal, but will help us match expertise to
          your budget.
        </p>

        <div className="mt-2 flex flex-col gap-2">
          <div className="flex items-start gap-[10px]">
            <RadioButton
              id={""}
              name={"influencerLevel"}
              value={""}
              className=""
            />
            <div className="text-navyBlueNormal">
              <label className="text-base font-medium">Entry Level </label>
              <p className="text-sm font-normal">
                Pulvinar consequat mattis in lorem nullam pulvinar sagittis
                dignissim{" "}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-[10px]">
            <RadioButton
              id={""}
              name={"influencerLevel"}
              value={""}
              className=""
            />
            <div className="text-navyBlueNormal">
              <label className="text-base font-medium">Micro Influencer </label>
              <p className="text-sm font-normal">
                Pulvinar consequat mattis in lorem nullam pulvinar sagittis
                dignissim{" "}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-[10px]">
            <RadioButton
              id={""}
              name={"influencerLevel"}
              value={""}
              className=""
            />
            <div className="text-navyBlueNormal">
              <label className="text-base font-medium">Major Influencer</label>
              <p className="text-sm font-normal">
                Pulvinar consequat mattis in lorem nullam pulvinar sagittis
                dignissim{" "}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col">
        <Heading className="text-base font-bold">
          Select Preferred Country
        </Heading>
        <p className="text-sm font-normal text-whiteDarker">
          This will help us match influencers from the area to your campaign.
        </p>
        <FormSelect placeholder="Select Preferred Countries" options={[]} />
      </div>
      <Heading className="text-sm font-medium">Selected Countries</Heading>
      <div className="flex flex-wrap gap-2">
        {selectedCountries.map((item, idx) => (
          <Badge
            key={idx}
            icon={<Image src={UKflag} alt="icon" className="h-4 w-6" />}
            type="deselect"
            onCancel={() => handleDeselect(item)}
          >
            {item}
          </Badge>
        ))}
      </div>
      <div className="mt-10 flex gap-4">
        <Button onClick={onClick} variant="white">
          Back
        </Button>
        <Button onClick={onClick}>Next</Button>
      </div>
    </form>
  );
}

export default ScopeForm;
