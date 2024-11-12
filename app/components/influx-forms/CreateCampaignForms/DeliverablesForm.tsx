import Image from "next/image";

import { GoDotFill } from "react-icons/go";

import { Button } from "@/components/buttons";
import { InputField, RadioButton } from "@/components/inputs";
import { Heading } from "@/components/texts";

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

const preferredChannles = ["Newsletter", "Podcast", "Twitch", "Snapchat", "Medium"];

function DeliverablesForm({ onClick }: DeliverablesFormProps) {
  return (
    <form className="text-[#999999] flex flex-col ipadPro:w-[55.25vw] ipadAir:w-full ipadMini:w-[65vw] ipadMiniAbove:p-5">
      <div className="">
        <p className=""> Deliverables</p>
        <Heading className="py-2 text-[18px] font-medium">
          In ornare venenatis quam sodales tincidunt malesuada.
        </Heading>
        <p className="text-base font-normal text-[#595959]">
          Dui purus urna iaculis quam quam. Nibh habitant nec tristique maecenas
          mauris. Lorem interdum orci eget elementum ac in.
        </p>
      </div>
      <div className="mb-6 mt-6 flex flex-col gap-4">
        <label className="text-base font-medium text-blueDarker">
          What are your expectation for this campaign? *
        </label>
        <textarea
          className="rounded-lg border border-whiteDark p-5"
          placeholder="Input field description"
          rows={6}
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
        <div className="mt-2 flex lg:gap-2 gap-0">
          {preferredChannles.map((channel, idx) => (
            <p
              key={idx}
              className="flex flex-grow-0 items-center gap-2 text-xs
               md:text-sm lg:text-sm text-blueDarker"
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
