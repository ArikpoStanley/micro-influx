import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { FaCrown } from "react-icons/fa";
import { FaMoneyBills } from "react-icons/fa6";
import { IoBookmarkOutline } from "react-icons/io5";
import { MdLocationOn } from "react-icons/md";

import Badge from "@/components/texts/Badge";
import { dot } from "@/helpers/svgs";
import { useUserStore } from "@/stores/userSlice.ts";

interface InfluencerCardGrid {
  isApplicationsSubmitted: boolean;
}

const services: string[] = [
  "Photography",
  "Videography",
  "Livestream",
  "Podcasting",
  "Storytelling",
];

type InfluencerCardGridProps = {
  isApplicationsSubmitted?: boolean;
  isApproved?: boolean;
  applicationState?: "started" | "paused";
};

function InfluencerCardGrid({
  isApplicationsSubmitted = false,
  isApproved = false,
  applicationState,
}: InfluencerCardGridProps) {
  const [showAllSkills, setShowAllSkills] = useState(false);
  const router = useRouter();

  const userType = useUserStore((state) => state.userType);

  const visibleSkills = showAllSkills ? services : services.slice(0, 2);

  const handleNavigate = (param: "toChatPage" | "toDetailsPage") => {
    if (param === "toDetailsPage")
      return router.push(
        "/campaigns/submitted-applications/2/application-details/1"
      );

    router.push(`/messages/${userType}`);
  };

  return (
    <div
      onClick={() => handleNavigate("toDetailsPage")}
      className="cursor-pointer border-b-2 bg-white p-4 md:rounded-2xl md:p-6 md:shadow"
    >
      {isApproved ? (
        <div className="leaing-[1.6rem] md:leaing-[1.6rem] font-sf text-sm font-medium leading-[1.4rem] text-blueDarker md:hidden md:text-base">
          Approved Application
        </div>
      ) : null}
      <div className="flex justify-between">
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

              <p>{isApplicationsSubmitted ? "3 hours ago" : "Niche"}</p>
            </div>
          </div>
        </div>

        <div
          className={` ${!isApplicationsSubmitted ? "flex gap-4" : "hidden"}`}
        >
          <IoBookmarkOutline className="size-6 text-blueDarker" />
        </div>

        <div
          className={` ${isApplicationsSubmitted ? "flex gap-4" : "hidden"}`}
        >
          {isApproved ? (
            <button
              className="border-none"
              onClick={(e) => {
                e.stopPropagation();
                if (applicationState === "paused")
                  handleNavigate("toDetailsPage");
                if (applicationState === "started")
                  handleNavigate("toChatPage");
              }}
            >
              {applicationState === "started" ? (
                <Image
                  height={24}
                  width={24}
                  alt={"Chat"}
                  src={"/svgs/chat.svg"}
                />
              ) : (
                <Image
                  height={24}
                  width={24}
                  alt={"Chat"}
                  src={"/svgs/chat-light.svg"}
                />
              )}
            </button>
          ) : (
            <button
              className="border-none"
              onClick={(e) => {
                e.stopPropagation();
                handleNavigate("toDetailsPage");
              }}
            >
              <Image
                height={24}
                width={24}
                alt={"Details"}
                src={"/svgs/navigate.svg"}
              />
            </button>
          )}
        </div>
      </div>

      {!isApproved ? (
        <div className="my-6 flex items-center justify-between text-base text-blueDarker">
          <div className="flex items-center gap-2">
            <FaMoneyBills className="size-6 text-blueNormal" />{" "}
            <p className="font-bold">
              $450k{!isApplicationsSubmitted ? "+" : null}
              {!isApplicationsSubmitted ? (
                <span className="ml-1 text-sm font-normal text-whiteDarker">
                  Earned
                </span>
              ) : null}
            </p>{" "}
          </div>
          <div className="flex items-center gap-2">
            {!isApplicationsSubmitted ? (
              <>
                {" "}
                <MdLocationOn className="size-6 text-blueNormal" />
                Lagos, Nigeria.
              </>
            ) : (
              <>
                <div className="hidden items-center gap-1 text-sm font-medium leading-[1.4rem] text-navyBlueNormal md:flex md:gap-2 md:text-base">
                  <FaCrown className="size-6 text-blueNormal" />
                  91% Job success
                </div>
                <div className="flex items-center gap-1 text-sm font-medium leading-[1.4rem] text-navyBlueNormal md:hidden md:gap-2 md:text-base">
                  <MdLocationOn className="size-6 text-blueNormal" />
                  Lagos, Nigeria.
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="my-6 flex items-center justify-between text-blueDarker">
          <div className="flex items-center gap-1 md:gap-2">
            <FaMoneyBills className="size-5 text-blueNormal" />{" "}
            <p className="hidden text-sm font-bold md:block md:text-base">
              $450+
            </p>{" "}
            <p className="flex items-center gap-1 text-sm font-medium leading-[1.4rem] text-navyBlueNormal md:hidden md:gap-2 md:text-base">
              $450
            </p>{" "}
          </div>

          <div className="flex items-center gap-1 text-sm font-medium leading-[1.4rem] text-navyBlueNormal md:gap-2 md:text-base">
            <FaCrown className="size-5 text-blueNormal" />
            91% Job success
          </div>
          <div className="flex items-center gap-1 text-sm font-medium leading-[1.4rem] text-navyBlueNormal md:hidden md:gap-2 md:text-base">
            <MdLocationOn className="size-5 text-blueNormal" />
            Lagos, Nigeria.
          </div>
        </div>
      )}

      <div>
        <p className="line-clamp-2 text-base font-normal text-navyBlueNormal">
          <span className="font-bold text-blueDarker">My Bio:</span> lectus
          feugiat. Sed ultrices duis interdum at odio suspendisse id metus sem.
          Senectus eu faucibus egestas faucibus dolor tortor ante. Consequat
          ipsum volutpat arcu est nam tristique. Eget in faucibus massa morbi
          ornare. Lectus justo id laoreet felis nullam tristique.
        </p>
      </div>

      <div
        className={` ${!isApplicationsSubmitted ? "my-4 flex flex-col gap-2" : "hidden"} `}
      >
        <p className="text-sm font-bold text-blueDarker">Special Skills</p>
        <div className="flex flex-wrap items-center gap-2 font-medium text-primary">
          {visibleSkills.map((item, idx) => (
            <Badge key={idx}>{item}</Badge>
          ))}

          <button
            className="font-medium text-blueDarker"
            onClick={() => setShowAllSkills(!showAllSkills)}
          >
            {showAllSkills
              ? "Show less"
              : `+ ${services.length - 2} more skills`}
          </button>
        </div>
      </div>
    </div>
  );
}

export default InfluencerCardGrid;
