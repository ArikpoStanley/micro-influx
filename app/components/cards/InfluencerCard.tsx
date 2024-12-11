"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { BiChevronDown } from "react-icons/bi";
import { FaCrown, FaMoneyBills } from "react-icons/fa6";
import { FiSend } from "react-icons/fi";
import { IoBookmarkOutline } from "react-icons/io5";
import { MdLocationOn } from "react-icons/md";

import { Button } from "@/components/buttons";
import Badge from "@/components/texts/Badge";
import { dot } from "@/helpers/svgs";
import { useUserStore } from "@/stores/userSlice.ts";

const services: string[] = [
  "Photography",
  "Videography",
  "Livestream",
  "Podcasting",
  "Storytelling",
];

type InfluencerCardProps = {
  isApplicationsSubmitted?: boolean;
  isApproved?: boolean;
  applicationState?: "started" | "paused";
};

function InfluencerCard({
  isApplicationsSubmitted = false,
  isApproved = false,
  applicationState,
}: InfluencerCardProps) {
  const router = useRouter();

  const userType = useUserStore((state) => state.userType);

  const handleApproveApplicationChatButtonClick = (
    param: "paused" | "started" | undefined
  ) => {
    if (param === "paused") handleNavigate("toDetailsPage");
    if (param === "started") handleNavigate("toChatPage");
  };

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
      className={` ${!isApplicationsSubmitted ? "rounded-2xl bg-white p-6 shadow" : ""} mb-4 cursor-pointer`}
    >
      <div className="flex items-center justify-between">
        <div className="flex w-max items-center gap-4">
          <Image
            height={48}
            width={48}
            alt={"the"}
            src={"/images/campaign3.png"}
          />
          <div>
            <p className="text-xl font-bold text-blueDarker">Influencer Name</p>

            <div className="flex items-center gap-2 text-base font-medium text-whiteDarker">
              {!isApplicationsSubmitted ? (
                <>
                  <p>Category</p>
                  <div className="text-black">{dot()}</div>
                  <p>Niche</p>
                </>
              ) : (
                <>
                  <p className="font-sf text-base font-medium leading-[1.6rem]">
                    Niche / Category
                  </p>
                  <div className="text-black">{dot()}</div>
                  <p>Submitted 3 hours ago</p>
                </>
              )}
            </div>
          </div>
        </div>

        {!isApplicationsSubmitted ? (
          <div className="flex gap-4">
            <Button
              leftIcon={
                <IoBookmarkOutline className="size-4 text-blueDarker" />
              }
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
        ) : (
          <div className="flex flex-1">
            {isApproved ? (
              <div className="flex w-full items-center">
                <div className="leaing-[1.6rem] mx-auto font-sf text-base font-medium text-blueDarker">
                  Approved Application
                </div>
                <div>
                  <button
                    className="border-none"
                    onClick={(e) => {
                      e.preventDefault();
                      handleApproveApplicationChatButtonClick(applicationState);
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
                </div>
              </div>
            ) : (
              <button
                className="ml-auto border-none"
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
        )}
      </div>
      <div className="my-6 flex items-center justify-between text-blueDarker">
        <div className="flex items-center gap-2">
          <FaMoneyBills className="size-6 text-blueNormal" />{" "}
          <p className="text-xl font-bold">
            $450k{!isApplicationsSubmitted ? "+" : null}
            {!isApplicationsSubmitted ? (
              <span className="ml-1 text-sm font-normal text-whiteDarker">
                earned
              </span>
            ) : null}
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
          <span className="mr-1 font-bold text-blueDarker">My Bio:</span>
          lectus feugiat. Sed ultrices duis interdum at odio suspendisse id
          metus sem. Senectus eu faucibus egestas faucibus dolor tortor ante.
          Consequat ipsum volutpat arcu est nam tristique. Eget in faucibus
          massa morbi ornare. Lectus justo id laoreet felis nullam tristique.
        </p>
      </div>

      <div
        className={` ${!isApplicationsSubmitted ? "my-4 flex flex-col gap-2" : "hidden"}`}
      >
        <p className="text-sm font-bold text-blueDarker">Special Skills</p>
        <div className="relative flex flex-row items-center gap-2 font-medium text-primary">
          {services.map((item, idx) => (
            <Badge key={idx} className="relative text-[12px] lg:text-sm">
              {item}
            </Badge>
          ))}
          + 2 more Skills
        </div>
      </div>

      <div
        className={`${!isApplicationsSubmitted ? "flex w-full items-center justify-end gap-1" : "hidden"}`}
      >
        <p className="">View Profile</p>
        <BiChevronDown size={20} color="#053559" />
      </div>
    </div>
  );
}

export default InfluencerCard;
