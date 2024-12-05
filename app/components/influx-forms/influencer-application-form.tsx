"use client";

import Image from "next/image";

import { GoDotFill } from "react-icons/go";

import Button from "@/components/buttons/Button";
import { InputField, RadioButton } from "@/components/inputs";
import { Heading } from "@/components/texts";

import UploadFile from "../inputs/upload-file";

type InfluencerApplicationFormProps = {
  onClick?: () => void;
};

const channels = [
  {
    channel: "All Channels",
  },
  {
    channel: "Instagram",
    logo: "Instagram"
  },
  {
    channel: "Facebook",
    logo: "Facebook",
  },
  {
    channel: "Youtube",
    logo: "Youtube",
  },
  {
    channel: "Tiktok",
    logo: "TikTok",
  },
  {
    channel: "Twitch",
    logo: "Twitch",
  },
  {
    channel: "Other Channels",
  },
];

const preferredChannels = [
  "Newsletter",
  "Podcast",
  "Twitter",
  "Snapchat",
  "Medium",
];

function InfluencerApplicationForm({
  onClick,
}: InfluencerApplicationFormProps) {
  return (
    <form className="text-whiteDarker">
      <div className="">
        <InputField placeholder="Enter Price" label="Price" />
        <Heading className="mt-2 text-base font-medium md:block hidden">
          Select channels
        </Heading>
        <Heading className="mt-2 text-base font-medium md:hidden block">
          Channels
        </Heading>
        <p className="text-sm font-normal text-whiteDarker">
          This would help influencers satisfy you better
        </p>
        <div>
          {channels.map((channel, idx) => (
            <div className="flex gap-[10px] py-2" key={idx}>
              <RadioButton
                name={"channels"}
                className="size-4 border checked:border-[4px]"
              />
              {channel.logo && (
                <Image
                  src={`/images/socials/${channel.logo}.png`}
                  alt={channel?.channel}
                  width={24}
                  height={24}
                  className="size-6"
                />
              )}
              <label
                htmlFor=""
                className="text-base font-medium text-blueDarker"
              >
                {channel.channel}
              </label>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4">
        <InputField placeholder="Enter other preferred channels here" />
        <div className="my-2 flex flex-wrap gap-2">
          {preferredChannels.map((channel, idx) => (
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
      <div className="flex flex-col">
        <Heading className="text-base font-medium mt-3">Images</Heading>
        <div className="flex flex-wrap gap-2 py-2">
          <UploadFile />
          <UploadFile />
          <UploadFile />
          <UploadFile />
        </div>
      </div>
      <div className="mt-10 flex gap-4">
        <Button onClick={onClick}>Submit Application</Button>
      </div>{" "}
    </form>
  );
}

export default InfluencerApplicationForm;
