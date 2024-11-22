import Image from "next/image";
import { useState } from "react";

import { Button } from "@/components/buttons";
import { InputField } from "@/components/inputs";
import { Heading } from "@/components/texts";
import {
  discordColourIcon,
  facebookIcon,
  instagramColourIcon,
  linkedInIcon,
  plusIcon,
  snapChatColourIcon,
  tikTokColoredIcon,
  twitchColourIcon,
  xColoredIcon,
  xIcon,
  youtubeColourIcon,
} from "@/helpers/svgs";

import { SkillsSearchBar } from "../SearchBar";
import CheckboxList from "./CheckboxList";
import CustomSelectLabel from "./CustomSelectLabel";
import FormInput from "./FormInput";
import FormSelect from "./FormSelect";
import FormTextArea from "./FormTextArea";

const socialPlatforms = [
  { name: "Instagram", rates: [], profile: "", noOfFollowers: "" },
  { name: "Facebook", rates: [], profile: "", noOfFollowers: "" },
  { name: "TikTok", rates: [], profile: "", noOfFollowers: "" },
  { name: "Youtube", rates: [], profile: "", noOfFollowers: "" },
  { name: "LinkedIn", rates: [], profile: "", noOfFollowers: "" },
  { name: "X", rates: [], profile: "", noOfFollowers: "" },
  { name: "Snapchat", rates: [], profile: "", noOfFollowers: "" },
  { name: "Discord", rates: [], profile: "", noOfFollowers: "" },
  { name: "Twitch", rates: [], profile: "", noOfFollowers: "" },
];

const demographics = [
  { label: "Nigeria", audience: 1, imagePath: "/images/flags/nigeria.png" },
  { label: "United Kingdom", audience: 1, imagePath: "/images/flags/uk.png" },
  { label: "Spain", audience: 1, imagePath: "/images/flags/spain.png" },
];

type platform = {
  name: string;
  rates: string[];
  noOfFollowers: string;
  profile: string;
};

export default function EditProfileFormInfluencer() {
  const [personalInformation, setPersonalInformation] = useState({
    firstName: "",
    lastName: "",
    influencerCategory: "",
    country: "",
    bio: "",
  });
  const [accountDetails, setAccountDetails] = useState({
    accountName: "",
    accountNumber: "",
    bankName: "",
  });
  const [selectedSkills, setSelectedSkills] = useState([
    "Photography",
    "Videography",
    "Live Stream",
    "Podcasting",
    "Storytelling",
  ]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<platform[]>([]);
  const [selectedDemographics, setSelectedDemographics] = useState<
    Record<string, any>[]
  >([]);
  const [previousCollaborations, setPreviousCollaborations] = useState<any[]>(
    []
  );
  const [newRate, setNewRate] = useState<{ name: string; rate: string }>({
    name: "",
    rate: "",
  });

  return (
    <div>
      <div className="flex flex-col gap-2">
        <Heading>Personal Information</Heading>
        <div className="grid gap-2 md:grid-cols-2 minDesktop:gap-4">
          <InputField label="First Name" />
          <InputField label="Last Name" />
        </div>
        <div className="grid items-center gap-2 md:grid-cols-2 minDesktop:gap-4">
          <InputField label="Influencing Category" />
          <FormSelect
            className="!h-[3.125rem] w-full border border-primary md:mt-[0.4375rem]"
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
        </div>
        <FormTextArea
          {...{
            label: "My Bio",
            name: "bio",
            value: personalInformation.bio,
            rows: 4,
            placeholder: "Tell us about yourself",
            onChange: (e) =>
              setPersonalInformation({
                ...personalInformation,
                bio: e.target.value,
              }),
          }}
        />

        <Heading>Account Details</Heading>
        <InputField label="Account Name" />
        <InputField label="Account Number" />
        <FormSelect
          {...{
            label: "Bank Name",
            options: [
              {
                value: "gtb bank",
                label: (
                  <CustomSelectLabel
                    {...{
                      label: "Guaranty Trust Bank",
                      imagePath: "/images/banks/gtb.png",
                    }}
                  />
                ),
              },
              {
                value: "zenith bank",
                label: (
                  <CustomSelectLabel
                    {...{
                      label: "Zenith Bank",
                      imagePath: "/images/banks/zenith.png",
                    }}
                  />
                ),
              },
              {
                value: "uba",
                label: (
                  <CustomSelectLabel
                    {...{ label: "UBA", imagePath: "/images/banks/uba.png" }}
                  />
                ),
              },
            ],
            placeholder: "Select Bank",
            onChange: (value) =>
              setAccountDetails({ ...accountDetails, bankName: value }),
          }}
        />

        <Heading>Skills</Heading>
        <SkillsSearchBar placeholder="Enter preferred skill" />
        <p className="text-[13px] font-medium">Selected Skills</p>
        <div className="flex flex-wrap gap-2">
          {selectedSkills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-2 rounded-lg border border-primary px-2 py-1"
            >
              <p className="text-[13px] font-medium text-primary">{skill}</p>
              <button
                onClick={() =>
                  setSelectedSkills(
                    selectedSkills.filter((item) => item !== skill)
                  )
                }
                className="p-1 text-[#053559]"
              >
                {xIcon()}
              </button>
            </div>
          ))}
        </div>

        <h6 className="text-fold:xl mb-2 mt-6 text-base font-medium text-primary minDesktop:mt-8 minDesktop:text-2xl">
          Active Accounts
        </h6>
        <p className="text-base font-normal text-navyBlueNormal">
          Select your Active Accounts
        </p>
        <div className="flex flex-wrap gap-2">
          {socialPlatforms.map((platform, index) => (
            <button
              onClick={() => {
                if (selectedPlatforms.includes(platform)) {
                  setSelectedPlatforms(
                    selectedPlatforms.filter((item) => item !== platform)
                  );
                } else {
                  setSelectedPlatforms([...selectedPlatforms, platform]);
                }
              }}
              key={index}
              className={`flex items-center gap-2 rounded-lg border border-primary px-2 py-1 ${selectedPlatforms.includes(platform) ? "border-primary bg-[#DBF0FF]" : ""}`}
            >
              {platform.name === "Twitch" && twitchColourIcon()}
              {platform.name === "Discord" && discordColourIcon()}
              {platform.name === "Snapchat" && snapChatColourIcon()}
              {platform.name === "X" && xColoredIcon()}
              {platform.name === "Youtube" && youtubeColourIcon()}
              {platform.name === "TikTok" && tikTokColoredIcon()}
              {platform.name === "Facebook" && facebookIcon()}
              {platform.name === "Instagram" && instagramColourIcon()}
              {platform.name === "LinkedIn" && linkedInIcon()}
              <p className="text-[13px] font-medium text-primary">
                {platform.name}
              </p>
            </button>
          ))}
        </div>

        <div>
          {selectedPlatforms.map((platform, index) => {
            return (
              <div key={index} className="mt-6 border-b pb-3">
                <div className="flex items-center gap-2">
                  <Image
                    src={`/images/socials/${platform.name}.png`}
                    width={40}
                    height={40}
                    alt={platform.name + " logo"}
                    className="p-1"
                  />
                  <p className="text-[20px] font-semibold text-primary">
                    {platform.name}
                  </p>
                </div>
                <div className="grid-cols-3 gap-2 minDesktop:grid">
                  <div className="col-span-2">
                    <FormInput
                      {...{
                        value: platform.profile,
                        name: "link",
                        placeholder: `Enter your ${platform.name} Profile URL here`,
                        onChange: (e) => {
                          platform.profile = e.target.value;
                          setSelectedPlatforms([...selectedPlatforms]);
                        },
                      }}
                    />
                  </div>
                  <FormInput
                    {...{
                      value: platform.noOfFollowers,
                      name: "noOfFollowers",
                      placeholder: "No. of Followers",
                      onChange: (e) => {
                        platform.noOfFollowers = e.target.value;
                        setSelectedPlatforms([...selectedPlatforms]);
                      },
                    }}
                  />
                </div>
                <CheckboxList
                  options={demographics}
                  label="Select Audience's Demographics"
                  itemTitle="Countries"
                  selectedItems={selectedDemographics}
                  setSelectedItems={setSelectedDemographics}
                />
              </div>
            );
          })}
        </div>

        <div className="mb-2 mt-6 flex items-center justify-between text-primary minDesktop:mt-8">
          <Heading>Previous Collaborations</Heading>
          <p>{previousCollaborations.length} link(s) added</p>
        </div>
        <InputField placeholder="Collaboration Title" />
        <InputField placeholder="Collaboration Link" />
        <div className="flex flex-wrap gap-2">
          {previousCollaborations.map((collaboration, index) => (
            <div
              key={index}
              className="flex items-center gap-2 rounded-lg border border-primary px-2 py-1"
            >
              <p className="text-[13px] font-medium text-primary">
                {collaboration.title}
              </p>
              <button
                onClick={() =>
                  setPreviousCollaborations(
                    previousCollaborations.filter(
                      (item) => item !== collaboration
                    )
                  )
                }
                className="p-1 text-[#053559]"
              >
                {xIcon()}
              </button>
            </div>
          ))}
        </div>
        <Button>Save Collaboration</Button>
      </div>

      <div className="mb-2 mt-6 flex items-center justify-between text-primary minDesktop:mt-8">
        <Heading>Rate Card</Heading>
        <p>{selectedPlatforms.length} account(s) selected</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {socialPlatforms.map((platform, index) => (
          <button
            onClick={() => {
              if (selectedPlatforms.includes(platform)) {
                setSelectedPlatforms(
                  selectedPlatforms.filter((item) => item !== platform)
                );
              } else {
                setSelectedPlatforms([...selectedPlatforms, platform]);
              }
            }}
            key={index}
            className={`flex items-center gap-2 rounded-lg border border-primary px-2 py-1 ${selectedPlatforms.includes(platform) ? "border-primary bg-[#DBF0FF]" : ""}`}
          >
            {/* <Image
              src={`/images/socials/${platform.name}.png`}
              width={40}
              height={40}
              alt={platform.name + " logo"}
              className="p-1"
            /> */}

            {platform.name === "Twitch" && twitchColourIcon()}
            {platform.name === "Discord" && discordColourIcon()}
            {platform.name === "Snapchat" && snapChatColourIcon()}
            {platform.name === "X" && xColoredIcon()}
            {platform.name === "Youtube" && youtubeColourIcon()}
            {platform.name === "TikTok" && tikTokColoredIcon()}
            {platform.name === "Facebook" && facebookIcon()}
            {platform.name === "Instagram" && instagramColourIcon()}
            {platform.name === "LinkedIn" && linkedInIcon()}
            <p className="text-[13px] font-medium text-primary">
              {platform.name}
            </p>
          </button>
        ))}
      </div>

      <div>
        {selectedPlatforms.map((platform: platform, index: number) => {
          return (
            <div key={index} className="mt-6 border-b pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Image
                    src={`/images/socials/${platform.name}.png`}
                    width={40}
                    height={40}
                    alt={platform.name + " logo"}
                    className="p-1"
                  />

                  <p className="text-[20px] font-semibold text-primary">
                    {platform.name}
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (newRate.rate.length > 0) {
                      platform.rates.push(newRate.rate);
                      setNewRate({ name: platform.name, rate: "" });
                    }
                  }}
                  className="rounded bg-primary p-1 text-white"
                >
                  {plusIcon()}
                </button>
              </div>
              <div className="">
                {platform.rates.map((rate: string, index: number) => {
                  return (
                    <div
                      className="mt-3 rounded-lg border border-primary p-3 text-primary"
                      key={index}
                    >
                      {rate}
                    </div>
                  );
                })}

                <FormInput
                  {...{
                    value: newRate.name === platform.name ? newRate.rate : "",
                    name: "rate",
                    placeholder: "Task Description {$750}",
                    onChange: (e) =>
                      setNewRate({ name: platform.name, rate: e.target.value }),
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col gap-2 minDesktop:mt-8 minDesktop:flex-row minDesktop:gap-4">
        <Button>Save Changes</Button>
        <Button variant="white">Cancel</Button>
      </div>
    </div>
  );
}
