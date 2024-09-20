import Image from "next/image";
import React from "react";

import { GoDotFill } from "react-icons/go";

import { Button } from "@/components/buttons";
import { InputField, RadioButton } from "@/components/inputs";
import { Heading } from "@/components/texts";
import Badge from "@/components/texts/Badge";

import FormSelect from "../FormSelect";

type DeliverablesFormProps = {
  onClick?: () => void;
};

const channels = [
  {
    channel: "Any preferred Platform can be used",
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
    logo: "Tiktok",
  },
  {
    channel: "Twitch",
    logo: "Twitch",
  },
  {
    channel: "Other Channels",
  },
];

const preferredChannles = ["Newsletter", "Podcast", "Twitch"];

function DeliverablesForm({ onClick }: DeliverablesFormProps) {
  return (
    <form className="text-whiteDarker">
      <div className="">
        <p className="font-medium text-whiteDark"> Deliverables</p>
        <Heading className="py-2 text-[18px] font-medium">
          In ornare venenatis quam sodales tincidunt malesuada.
        </Heading>
        <p className="text-base font-normal">
          Dui purus urna iaculis quam quam. Nibh habitant nec tristique maecenas
          mauris. Lorem interdum orci eget elementum ac in.
        </p>
      </div>
      <div className="mb-6 mt-6 flex flex-col gap-4">
        <label className="text-base font-medium text-blueDarker">
          What are your expectation for this campaign? *
        </label>
        <textarea
          className="rounded-lg border border-whiteDark"
          rows={20}
          cols={10}
        ></textarea>
      </div>
      <div>
        <Heading className="text-[18px] font-bold">
          Select preferred channels if you have any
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
                  alt=""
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
        <div className="mt-2 flex gap-2">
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
      <div className="mt-10 flex gap-4">
        <Button onClick={onClick} variant="white">
          Back
        </Button>
        <Button onClick={onClick}>Next</Button>
      </div>{" "}
    </form>
  );
}

export default DeliverablesForm;
