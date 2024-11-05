import Image from "next/image";
import { useState } from "react";
import { FaMoneyBills } from "react-icons/fa6";
import { IoBookmarkOutline } from "react-icons/io5";
import { MdLocationOn } from "react-icons/md";

import Badge from "@/components/texts/Badge";
import { dot } from "@/helpers/svgs";

const services: string[] = ["Photography", "Videography", "Livestream", "Podcasting", "Storytelling"];

function InfluencerCardGrid() {
  const [showAllSkills, setShowAllSkills] = useState(false);

  // Limit the visible skills to the first two or show all based on state
  const visibleSkills = showAllSkills ? services : services.slice(0, 2);

  return (
    <div className="mb-4 border-b-2 bg-white p-4 md:rounded-2xl md:p-6 md:shadow">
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
          <IoBookmarkOutline className="size-6 text-blueDarker" />
        </div>
      </div>

      <div className="my-6 flex items-center justify-between text-base text-blueDarker">
        <div className="flex items-center gap-2">
          <FaMoneyBills className="size-6 text-blueNormal" />{" "}
          <p className="font-bold">
            $450k+ <span className="text-sm text-whiteDarker">Earned</span>{" "}
          </p>{" "}
        </div>
        <div className="flex items-center gap-2">
          <MdLocationOn className="size-6 text-blueNormal" />
          Lagos, Nigeria.
        </div>
      </div>

      <div>
        <p className="text-base font-normal text-navyBlueNormal line-clamp-2">
          <span className="font-bold text-blueDarker">My Bio:</span> lectus
          feugiat. Sed ultrices duis interdum at odio suspendisse id metus sem.
          Senectus eu faucibus egestas faucibus dolor tortor ante. Consequat
          ipsum volutpat arcu est nam tristique. Eget in faucibus massa morbi
          ornare. Lectus justo id laoreet felis nullam tristique.
        </p>
      </div>

      <div className="my-4 flex flex-col gap-2">
        <p className="text-sm font-bold text-blueDarker">Special Skills</p>
        <div className="flex flex-wrap gap-2 items-center text-primary font-medium">
          {visibleSkills.map((item, idx) => (
            <Badge key={idx}>{item}</Badge>
          ))}

          <button
            className="text-blueDarker font-medium"
            onClick={() => setShowAllSkills(!showAllSkills)}
          >
            {showAllSkills ? "Show less" : `+ ${services.length - 2} more skills`}
          </button>
        </div>
      </div>
    </div>
  );
}

export default InfluencerCardGrid;
