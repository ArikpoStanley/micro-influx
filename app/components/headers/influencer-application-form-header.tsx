import { useState } from "react";
/* eslint-disable @next/next/no-img-element */
import ShareCampaignBtn from "@/components/buttons/ShareCampaignBtn";
import { CampaignStatuses } from "@/data/appData";
import { cashIcon, downArrowIcon, shareIcon, UpArrowIcon, UpArrowIconBlue } from "@/helpers/svgs";
import { CampaignProps } from "@/types";
import CampaignDetailsItemsCopy from "../CampaignDetailsItemsCopy";
import CampaignStatus from "../CampaignStatus";

export default function InfluencerApplicationHeader({
  campaign,
  userType,
}: {
  campaign: CampaignProps;
  userType?: "brand" | "influencer";
}) {
  const [showDetails, setShowDetails] = useState(false);

  const toggleDetails = () => {
    setShowDetails((prev) => !prev);
  };

  return (
    <div
      className={`border-b pb-[1.5vw] ${
        userType === "brand"
          ? "rounded-2xl px-[1.25vw] py-[1.25vw] lg:text-white md:text-white text-primary md:block md:bg-[url('/images/Background.svg')]"
          : ""
      }`}
    >
      <div className="flex justify-between items-center">
        <div className="mt-[1vw] flex items-center">
          <img
            src={campaign.image}
            alt={campaign.title}
            className="h-[75px] w-[75px]"
          />
          <div className="ml-[1vw] flex flex-col justify-between py-[0.25vw]">
            <div className="flex items-center gap-[1vw]">
              <div className="flex justify-between w-full items-center">
                <div className="flex flex-row gap-[0.5vw] items-center">
                  <h4
                    className={`text font-semibold minDesktop:text-[1.25vw] lg:text-white md:text-white text-primary minDesktop:font-bold ${
                      userType === "brand" ? "" : "text-primary"
                    }`}
                  >
                    {campaign.title}
                  </h4>
                  <div className="hidden minDesktop:block">
                    <ShareCampaignBtn userType={userType} />
                  </div>
                  <div className="lg:text-white md:text-white text-primary minDesktop:hidden">{shareIcon()}</div>
                </div>
                <div className="ipadMiniAbove:hidden block justify-end self-end ml-auto">
                  <p className="text-[0.63vw]">4hrs ago</p>
                </div>
              </div>
            </div>
            <div className="mt-[1vw] gap-[2.5vw] minDesktop:flex">
              <div
                className={`flex items-center lg:gap-[0.5vw] gap-[0.25vw] text-grayish$${
                  userType === "brand" ? "text-white" : "text-grayish"
                }`}
              >
                <div className="w-[0.15vw] ipadMiniAbove:w-[1.62vw]">{cashIcon()}</div>
                <h6 className="xl:text-[1.26vw] lg:text-white md:text-white text-primary font-bold ">
                  <span className="pr-[0.15vw]">$2,500</span> - <span className="pl-[0.15vw]">$4,000</span>
                </h6>
                <p className="text-[14px] lg:text-white md:text-white text-primary">(+including product samples).</p>
              </div>
              <div className="hidden minDesktop:block">
                <CampaignDetailsItemsCopy userType={userType} campaign={campaign} />
              </div>
            </div>
          </div>
        </div>

        <div>
          {userType === "brand" ? (
            <div className="flex items-center justify-between">
              {!showDetails && (
                <div>
                  <button
                    onClick={toggleDetails}
                    className="items-center gap-[0.25vw] text-[14px] xl:text-[0.68vw] lg:text-[16px] justify-end ml-auto ipadMiniAbove:flex hidden"
                  >
                    Show More Details <span>{downArrowIcon()}</span>
                  </button>
                </div>
              )}
              {showDetails && (
                <button
                  onClick={toggleDetails}
                  className="flex items-center gap-[0.25vw] text-[14px] xl:text-[0.68vw] lg:text-white md:text-white text-primary ml-auto"
                >
                  Close Details <span className="hidden lg:flex">{UpArrowIcon()}</span>
                  <span className="text-primary">{UpArrowIconBlue()}</span>
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <CampaignStatus
                status={CampaignStatuses[campaign.status.toLowerCase()]}
              />
              <p className="text-[0.55vw] minDesktop:text-[0.68vw]">
                Posted {campaign.posted}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-[0.25vw] minDesktop:hidden">
        <CampaignDetailsItemsCopy userType={userType} campaign={campaign} />
      </div>

      {showDetails && (
        <div className="mt-[2vw] flex flex-col gap-[1.5vw] px-[0.5vw] minDesktop:mt-[3vw] minDesktop:px-0">
          <div>
            <h6 className="mb-[0.5vw] font-bold">Campaign Goals and Objective</h6>
            <p className="mb-[0.25vw]">
              Increase brand awareness and trust in TechGuru&apos;s latest tech
              products. Drive website traffic and boost sales by providing
              detailed insights into the features and benefits of each product.
              Sponsored posts with affiliate links for additional commission.
            </p>
            <ul className="my-[2vw] ml-[1vw] list-disc">
              <li>Cursus diam vestibulum orci eleife</li>
              <li>nd massa quis faucibus quisque.</li>
              <li>Consectetur sodales faucibus dignissi</li>
              <li>m varius nascetur blandit ornare ultricies</li>
            </ul>
            <p>
              Arcu eu scelerisque aliquam lorem et sed est nulla diam. In
              sagittis mauris cras sit a tellus nulla libero felis. In nisl
              tellus vitae in velit etiam rhoncus. Euismod purus massa mollis
              lobortis. Gravida integer id malesuadam pulvinar arcu eleifend
              metus odio vulputate enim justo. Proin proin viverra tortor lectus
              id et eu. Sagittis mattis quis vulputate massa volutpat integer
              nec.
            </p>
          </div>
          <div>
            <h6 className="mb-[0.5vw] font-bold">Target Audience</h6>
            <ul className="ml-[1vw] list-disc">
              <li>Tech enthusiasts</li>
              <li>Gadget lovers</li>
              <li>Early Tech Adopters</li>
            </ul>
          </div>
          <div>
            <h6 className="mb-[0.5vw] font-bold">Campaign Deliverables</h6>
            <ul className="ml-[1vw] list-disc">
              <li>Post a YouTube product review video</li>
              <li>Detailed blog posts</li>
              <li>5 Instagram stories showcasing the products.</li>
            </ul>
          </div>
          <div>
            <h6 className="mb-[0.5vw] font-bold">Campaign Channels</h6>
            <div className="flex items-center gap-[0.5vw]">
              <svg
                width="1.47vw"
                height="1.47vw"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="..." />
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
