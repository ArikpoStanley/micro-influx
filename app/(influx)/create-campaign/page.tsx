"use client";

import { useState } from "react";
import { LuArrowLeft, LuMenu } from "react-icons/lu";
import { Button } from "@/components/buttons";
import {
  DeliverablesForm,
  DescriptionForm,
  OverviewForm,
  ScopeForm,
  TargetAudienceForm,
  PreviewDetails,
} from "@/components/influx-forms/CreateCampaignForms";
import { Heading } from "@/components/texts";

// Define the FormType union
type FormType =
  | "overview"
  | "description"
  | "scope"
  | "deliverables"
  | "targetAudience"
  | "previewDetails";

// Define the CampaignForm type
type CampaignForm = {
  formType: FormType;
  number: number;
  name: string;
};

// Create the forms data with the required structure
const createCampaignForms: CampaignForm[] = [
  { formType: "overview", number: 1, name: "Overview" },
  { formType: "description", number: 2, name: "Description" },
  { formType: "scope", number: 3, name: "Scope" },
  { formType: "deliverables", number: 4, name: "Deliverables" },
  { formType: "targetAudience", number: 5, name: "Target Audience" },
];

function CreateCampaign() {
  const [form, setForm] = useState<FormType>("overview");
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const formComponents = {
    overview: <OverviewForm onClick={() => handleNextForm("description")} />,
    description: <DescriptionForm onClick={() => handleNextForm("scope")} />,
    scope: <ScopeForm onClick={() => handleNextForm("deliverables")} />,
    deliverables: (
      <DeliverablesForm onClick={() => handleNextForm("targetAudience")} />
    ),
    targetAudience: (
      <TargetAudienceForm onClick={() => handleNextForm("previewDetails")} />
    ),
    previewDetails: (
      <PreviewDetails onClick={() => handleNextForm("overview")} />
    ),
  };

  function handleNextForm(nextForm: FormType) {
    const nextIndex = createCampaignForms.findIndex(
      (form) => form.formType === nextForm
    );
    setCurrentIndex(nextIndex);
    setForm(nextForm);
  }

  function handleBackForm() {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      setForm(createCampaignForms[prevIndex].formType);
    }
  }

  return (
    <main className="flex flex-col md:mx-6 ">
      {/* Header */}
      <div className="flex w-full items-center justify-between">
        <div className="flex gap-2">
          <LuArrowLeft
            onClick={handleBackForm}
            className="cursor-pointer size-6 text-blueDarker md:size-8"
          />
          <Heading className="text-base font-medium md:text-2xl">
            Create a New Campaign
          </Heading>
        </div>
        <div>
          <Button variant="white" className="hidden md:block bg-transparent">
            Save to Draft
          </Button>
          <LuMenu className="block size-4 font-bold text-blueDarker md:hidden" />
        </div>
      </div>

      {/* Body */}
      <div
        className={`mt-4 md:rounded-2xl flex justify-center bg-white  ${
          form === "previewDetails" ? "w-full  " : "md:shadow-cardShadow flex-row gap-0 md:gap-[4.3vw] lg:gap-[8.3vw] mt-4 md:py-10 p-10"
        }`}
      >
        {/* Left side list of forms */}
        {form !== "previewDetails" && (
          <div className="hidden md:flex md:flex-col">
            {createCampaignForms.map((createCampaignForm, idx) => (
              <div key={idx} className="mb-8 flex items-center gap-4">
                <span
                  className={`grid lg:size-10 place-items-center rounded-full border-2 border-blueDarker ${
                    idx < currentIndex ? "bg-[#053559]" : ""
                  } ${idx === currentIndex ? "bg-white" : ""}`}
                >
                  {idx === currentIndex ? (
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
                  ) : idx < currentIndex ? (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect width="24" height="24" fill="#053559" />
                      <path
                        d="M4.125 13.125L9.375 18.375L19.875 7.125"
                        stroke="white"
                        strokeWidth="2.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    createCampaignForm.number
                  )}
                </span>

                <p
                  className={`${
                    idx === currentIndex ? "text-blueDarker" : "text-whiteDark"
                  } text-[16px] font-medium`}
                >
                  {createCampaignForm.name}
                </p>
              </div>
            ))}
          </div>
        )}
        {/* Form Section */}
        <div className={form === "previewDetails" ? "w-full" : ""}>
          {formComponents[form]}
        </div>
      </div>
    </main>
  );
}

export default CreateCampaign;
