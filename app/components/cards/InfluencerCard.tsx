import Image from "next/image";

import { FaCrown, FaMoneyBills } from "react-icons/fa6";
import { FiSend } from "react-icons/fi";
import { IoBookmarkOutline } from "react-icons/io5";
import { MdLocationOn } from "react-icons/md";
import { BiChevronDown } from "react-icons/bi";
import { Button } from "@/components/buttons";
import Badge from "@/components/texts/Badge";
import { dot } from "@/helpers/svgs";

const services: string[] = ["Photography", "Videography", "Livestream",  "Podcasting", "Storytelling"];

function InfluencerCard() {
  return (
    <div className="mb-4 rounded-2xl bg-white p-6 shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">

          <Image
            height={48}
            width={48}
            alt={"the"}
            src={"/images/campaign3.png"}
          />
          <div>
            <p className="text-xl font-bold text-blueDarker">Influencer Name</p>

            <div className="flex items-center gap-2 text-base font-medium text-whiteDarker">
              <p>Category</p>
              <div className="text-black">{dot()}</div>
              <p>Niche</p>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button
            leftIcon={<IoBookmarkOutline className="size-4 text-blueDarker" />}
            variant="white"
            className="h-12 text-sm"
          >
            Add to Favorite
          </Button>
          <Button
            leftIcon={<FiSend className="size-4" />}
            className="h-12 text-sm"
          >
            Send Campaign Invite
          </Button>
        </div>
      </div>
      <div className="my-6 flex items-center justify-between text-blueDarker">
        <div className="flex items-center gap-2">
          <FaMoneyBills className="size-6 text-blueNormal" />{" "}
          <p className="text-xl font-bold">
             $450k+<span className="text-sm text-whiteDarker ml-1 font-normal">earned</span>{" "}
          </p>{" "}
        </div>
        <div className="flex items-center gap-2">
          <FaCrown className="size-6 text-blueNormal" />
          91% Job success
        </div>
        <div className="flex items-center gap-2">
          <MdLocationOn className="size-6 text-blueNormal" />
          Lagos, Nigeria.
        </div>
      </div>

      <div>
        <p className="text-base font-normal text-navyBlueNormal">
          <span className="font-bold text-blueDarker mr-1">My Bio:</span>
          lectus feugiat. Sed ultrices duis interdum at odio suspendisse id
          metus sem. Senectus eu faucibus egestas faucibus dolor tortor ante.
          Consequat ipsum volutpat arcu est nam tristique. Eget in faucibus
          massa morbi ornare. Lectus justo id laoreet felis nullam tristique.
        </p>
      </div>

      <div className="my-4 flex flex-col gap-2">
        <p className="text-sm font-bold text-blueDarker">Special Skills</p>
        <div className="flex flex-row gap-2 items-center text-primary font-medium relative">
          {services.map((item, idx) => (
              <Badge key={idx} className="text-[12px] lg:text-sm relative">{item}</Badge>
            ))}

            + 2 more Skills
        </div>
      </div>

      <div className="w-full flex justify-end items-center gap-1">
        <p className="">View Profile</p>
        <BiChevronDown size={20} color="#053559" />
      </div>
    </div>
  );
}

export default InfluencerCard;
