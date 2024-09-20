import React, { useState } from "react";

import { Button } from "../buttons";
import CustomSelectLabel from "./CustomSelectLabel";
import FormInput from "./FormInput";
import FormSelect from "./FormSelect";
import FormSubmitBtn from "./FormSubmitBtn";

export default function EditProfileFormBrand() {
  const [personalInformation, setPersonalInformation] = useState({
    firstName: "",
    lastName: "",
    company: "",
    country: "",
    position: "",
  });
  const [contactInformation, setContactInformation] = useState({
    email: "",
    phoneNumber: "",
  });

  return (
    <div className="pb-5">
      <div className="flex flex-col gap-2">
        <h6 className="mb-2 text-2xl font-medium text-primary">
          Personal Information
        </h6>
        <div className="grid gap-2 minDesktop:grid-cols-2 minDesktop:gap-4">
          <FormInput
            {...{
              label: "First Name",
              value: personalInformation.firstName,
              name: "firstName",
              onChange: (e) =>
                setPersonalInformation({
                  ...personalInformation,
                  firstName: e.target.value,
                }),
            }}
          />
          <FormInput
            {...{
              label: "Last Name",
              value: personalInformation.lastName,
              name: "lastName",
              onChange: (e) =>
                setPersonalInformation({
                  ...personalInformation,
                  lastName: e.target.value,
                }),
            }}
          />
        </div>
        <FormInput
          {...{
            label: "Company",
            value: personalInformation.company,
            name: "company",
            onChange: (e) =>
              setPersonalInformation({
                ...personalInformation,
                company: e.target.value,
              }),
          }}
        />
        <FormInput
          {...{
            label: "Position / Job Title",
            value: personalInformation.position,
            name: "position",
            onChange: (e) =>
              setPersonalInformation({
                ...personalInformation,
                position: e.target.value,
              }),
          }}
        />
        <FormSelect
          {...{
            label: "Country",
            options: [
              {
                value: "ng",
                label: (
                  <CustomSelectLabel
                    {...{
                      label: "Nigeria",
                      imagePath: "/images/flags/nigeria.png",
                    }}
                  />
                ),
              },
              {
                value: "uk",
                label: (
                  <CustomSelectLabel
                    {...{
                      label: "United Kingdom",
                      imagePath: "/images/flags/uk.png",
                    }}
                  />
                ),
              },
              {
                value: "esp",
                label: (
                  <CustomSelectLabel
                    {...{
                      label: "Spain",
                      imagePath: "/images/flags/spain.png",
                    }}
                  />
                ),
              },
            ],
            placeholder: "Select Country",
            onChange: (value) =>
              setPersonalInformation({
                ...personalInformation,
                country: value,
              }),
          }}
        />

        <h6 className="mb-2 mt-6 text-2xl font-medium text-primary minDesktop:mt-10">
          Contact Information
        </h6>
        <FormInput
          {...{
            label: "Email Address",
            value: contactInformation.email,
            name: "email",
            onChange: (e) =>
              setContactInformation({
                ...contactInformation,
                email: e.target.value,
              }),
          }}
        />
        <FormInput
          {...{
            label: "Phone Number",
            value: contactInformation.phoneNumber,
            name: "phoneNumber",
            onChange: (e) =>
              setContactInformation({
                ...contactInformation,
                phoneNumber: e.target.value,
              }),
          }}
        />
      </div>
      <div className="mt-6 flex flex-col gap-2 minDesktop:mt-10 minDesktop:flex-row minDesktop:gap-4">
        <Button>Save hanges</Button>
        <Button variant="white">Cancel</Button>
      </div>
    </div>
  );
}
