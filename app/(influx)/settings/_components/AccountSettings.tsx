import Image from "next/image";
import { useState } from "react";

import { Button } from "@/components/buttons";
import { InputField } from "@/components/inputs";

export default function AccountSettings() {
  const [formData, setFormData] = useState({
    brandName: "Olivia Jacobs",
    description: "Fashion Brand Manager",
    email: "oliviajacobs@gmail.com",
    phone: "+234 809 749 4372",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex flex-col items-center justify-stretch pb-6 xl:block xl:px-6">
      <div className="flex justify-center pb-4 pt-6 xl:justify-between">
        <div className="relative">
          <div className="relative h-[7.5rem] w-[7.5rem] xl:h-20 xl:w-20">
            <Image src="/images/security-img.png" fill alt="" />
          </div>
          <button className="absolute bottom-[90px] left-24 h-6 w-6 rounded-[0.25rem] bg-blueDarker px-2 py-2 xl:bottom-14 xl:left-14">
            <Image src="/svgs/fe_edit.svg" alt="Edit" fill />
          </button>
        </div>

        <Button
          leftIcon={
            <div className="relative h-6 w-6">
              <Image src="/svgs/fe_edit.svg" alt="" fill />
            </div>
          }
          className="hidden h-10 w-max !px-4 !py-2 text-center font-sf text-base font-medium leading-[1.6rem] xl:flex"
        >
          Save Changes
        </Button>
      </div>

      <div className="flex w-full max-w-[26.875rem] flex-col gap-2">
        <InputField
          label="Brand Name"
          type="text"
          labelClass="text-base"
          placeholder="Enter your brand name"
          value={formData.brandName}
          onChange={(e) => handleInputChange("brandName", e.target.value)}
        />
        <InputField
          label="Description"
          type="text"
          labelClass="text-base"
          placeholder="Enter a description"
          value={formData.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
        />
        <InputField
          label="Email Address"
          type="email"
          labelClass="text-base"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
        />
        <InputField
          label="Phone Number"
          type="tel"
          labelClass="text-base"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={(e) => handleInputChange("phone", e.target.value)}
        />
      </div>

      <Button className="mt-6 flex h-10 w-max !px-12 !py-2 text-center font-sf text-base font-medium leading-[1.6rem] xl:hidden">
        Save Changes
      </Button>
    </div>
  );
}
