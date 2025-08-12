import { downArrow, instagramIcon, linkIcon } from "@/helpers/svgs";

import Badge from "../texts/Badge";

export default function ActiveAccountCard() {
  return (
    <div className="flex w-[content] items-center justify-between md:justify-stretch md:gap-[2rem]">
      <div className="flex items-center gap-2">
        <div className="h-[2rem] w-[2rem]"> {instagramIcon()}</div>

        <div>
          {" "}
          <p className="text-[16px] text-blueDarker">@Olivia_Jacobs</p>
          <div className="flex items-center gap-2">
            <p className="rounded text-[14px] text-whiteDarker">
              30.4k Followers
            </p>
            <Badge className="flex w-min items-center justify-center rounded-[0.25rem] py-[2px]">
              <p className="flex w-full items-center justify-center gap-2 text-[14px] font-normal text-blueDarker">
                Audience{downArrow()}
              </p>{" "}
            </Badge>
          </div>
        </div>
      </div>
      <a className="flex items-center gap-2 text-[#0D98FE]" href="#">
        <div>{linkIcon()}</div>
      </a>
    </div>
  );
}
