"use client";

import { useState } from "react";

import { LuArrowLeft } from "react-icons/lu";
import { LuMenu } from "react-icons/lu";

import { Button } from "@/components/buttons";
import {
  DeliverablesForm,
  DescriptionForm,
  OverviewForm,
  ScopeForm,
  TargetAudienceForm,
} from "@/components/influx-forms/CreateCampaignForms";
import { Heading } from "@/components/texts";
import { createCampaignForms } from "@/data/appData";

type FormType =
  | "overview"
  | "description"
  | "scope"
  | "deliverables"
  | "targetAudience";

function CreateCampaign() {
  const [form, setForm] = useState<FormType>("overview");
  function overviewFormSubmit() {
    setForm("description");
  }
  function descriptionFormSubmit() {
    setForm("scope");
  }
  function scopeFormSubmit() {
    setForm("deliverables");
  }
  function deliverablesFormSubmit() {
    setForm("targetAudience");
  }
  function targetAudienceFormSubmit() {
    return;
  }

  const formComponents = {
    overview: <OverviewForm onClick={overviewFormSubmit} />,
    description: <DescriptionForm onClick={descriptionFormSubmit} />,
    scope: <ScopeForm onClick={scopeFormSubmit} />,
    deliverables: <DeliverablesForm onClick={deliverablesFormSubmit} />,
    targetAudience: <TargetAudienceForm onClick={targetAudienceFormSubmit} />,
  };

  return (
    <main className="flex flex-col md:mx-6 ">
      {/* header */}
      <div className="flex w-full items-center justify-between">
        <div className="flex gap-2">
          <LuArrowLeft className="size-6 text-blueDarker md:size-8" />
          <Heading className="text-base font-medium md:text-2xl">
            Create a New Campaign
          </Heading>
        </div>
        <div className="">
          <Button variant="white"  className="hidden md:block bg-transparent">
            Save to Draft
          </Button>
          <LuMenu className="block size-4 font-bold text-blueDarker md:hidden" />
        </div>
      </div>
      {/* body */}
      <div className="md:shadow-cardShadow mt-4 bg-white p-5 md:flex md:rounded-2xl md:py-10 flex flex-row justify-center gap-0 md:gap-[4.3vw] lg:gap-[8.3vw] ">
        <div className="hidden md:flex md:flex-col">
          {createCampaignForms.map((createCampaignForm, idx) => (
            <div key={idx} className="mb-8 flex items-center gap-4">
              <span className="grid lg:size-10 place-items-center rounded-full border-2 border-blueDarker">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M4 20.0001V17.4801L17.875 3.58008L20.415 6.14308L6.52 20.0001H4ZM17.504 7.58808L19 6.11208L17.888 5.00008L16.412 6.49608L17.504 7.58808Z"
                    fill="#053559"
                  />
                </svg>
              </span>
              <p
                className={`${createCampaignForm.number === 1 ? "text-blueDarker" : "text-whiteDark"} text-[16px] font-medium `}
              >
                {" "}
                {createCampaignForm.name}{" "}
              </p>
            </div>
          ))}
        </div>
        <form>{formComponents[form]}</form>
      </div>
    </main>
  );
}

export default CreateCampaign;
