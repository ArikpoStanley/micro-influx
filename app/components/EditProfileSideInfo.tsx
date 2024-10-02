import React from "react";

import CircularProgressBar from "@/components/ProgressBars/CircularProgressBar";

type Props = {
  userType: "brand" | "influencer";
};

const sideOptions = {
  brand: ["Personal Information", "Contact Information"],
  influencer: [
    "Personal Information",
    "Account Details",
    "Skills",
    "Active Accounts",
    "Previous Collaboration",
    "Rate Card",
  ],
};

export default function EditProfileSideInfo(props: Props) {
  return (
    <div className="col-span-2 my-1 hidden midDesktop:mt-4 midDesktop:block">
      <div className="mb-6 flex items-center gap-4 rounded-2xl bg-[#E7F5FF] p-6 px-4">
        <CircularProgressBar percent={75} />
        <div className="text-primary">
          <h4 className="mb-2 text-xl font-bold">
            Complete Profile Information
          </h4>
          <p className="text-[13px] font-medium">
            New Message: Message Content...New Message: Message
          </p>
        </div>
      </div>
      {sideOptions[props.userType].map((option, index) => (
        <div
          key={index}
          className="border-b px-4 py-6 font-medium text-navyBlueNormal"
        >
          <p>{option}</p>
        </div>
      ))}
    </div>
  );
}
