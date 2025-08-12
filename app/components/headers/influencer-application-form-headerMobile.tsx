import { useState } from "react";
/* eslint-disable @next/next/no-img-element */
import ShareCampaignBtn from "@/components/buttons/ShareCampaignBtn";
import { CampaignStatuses } from "@/data/appData";
import { cashIcon, downArrowIcon, shareIcon, UpArrowIcon , UpArrowIconBlue } from "@/helpers/svgs";
import { CampaignProps } from "@/types";
import CampaignDetailsItemsCopy from "../CampaignDetailsItemsCopy";
import CampaignStatus from "../CampaignStatus";
import { Button } from "../Button";
import CampaignChannels from "@/components/CampaignChannels";

export default function InfluencerApplicationHeader({
  campaign,
  userType,
  setApply
}: {
  campaign: CampaignProps;
  userType?: "brand" | "influencer";
  setApply?: any;
}) {
  const [showDetails, setShowDetails] = useState(false);

  const toggleDetails = () => {
    setShowDetails((prev) => !prev);
  };

  return (
    <div
      className={`border-b pb-6 ${
        userType === "brand"
          ? " rounded-2xl lg:text-white md:text-white text-primary md:block md:bg-[url('/images/Background.svg')]"
          : ""
      }`}
    >
  

      <div className="border-b pb-4">
      <div className="flex justify-between items-center">
     
     <div className="flex items-center w-full">
       <img
         src={campaign.image}
         alt={campaign.title}
         className="h-[64px] w-[64px]"
       />
       <div className="ml-4 flex flex-col justify-between py-1 w-full">
         <div className="flex items-center gap-4 w-full">
         
          <div className="flex justify-between w-full items-center">
          <div className="flex flex-row justify-between gap-2 items-center">
          <h4
             className={`text font-semibold minDesktop:text-2xl  lg:text-white md:text-white text-primary minDesktop:font-bold ${
               userType === "brand" ? "" : "text-primary"
             }`}
           >
             {campaign.title}
           </h4>
           <div className="hidden minDesktop:block">
             <ShareCampaignBtn userType={userType} />
          </div>
          <div className=" lg:text-white md:text-white text-primary minDesktop:hidden">{shareIcon()}</div>

          </div>
          <div className="ipadMiniAbove:hidden inline-block justify-end"> 
           <p className="text-[12px]">4hrs ago</p>
         </div> 

          </div>

         </div>
         <div className="mt-2 gap-10 minDesktop:flex">
           <div
             className={`flex items-center lg:gap-2 gap-1 text-grayish${
               userType === "brand" ? "text-white" : "text-grayish"
             }`}
           >
             <div className="w-3 ipadMiniAbove:w-6">{cashIcon()}</div>
             <h6 className="lg:text-[16px] sm:text-[14px] text-[10px] lg:text-white md:text-white text-primary font-bold minDesktop:text-xl">
             <span className="pr-1">$2,500</span> - <span className="pl-1">$4,000</span>
             </h6>
             <p className="text-[10px] lg:text-white md:text-white text-primary">(+including product samples).</p>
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
         className="items-center gap-1 text-[10px] minDesktop:text-[13px] justify-end ml-auto ipadMiniAbove:flex hidden"
       >
         Show More Details <span>{downArrowIcon()}</span>
       </button>
       
       </div>
     )}
     {showDetails && (
       <button
         onClick={toggleDetails}
         className="flex items-center gap-1 text-[11px] minDesktop:text-[13px] lg:text-white md:text-white text-primary ml-auto"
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
     <p className="text-[10px] minDesktop:text-[13px]">
       Posted {campaign.posted}
     </p>
   </div>
 )}
</div>
     </div>

     <div className="mt-1 minDesktop:hidden ">
       <CampaignDetailsItemsCopy userType={userType} campaign={campaign} />
     </div>
      </div>
      {/* <div className="mt-4 minDesktop:hidden">
        <Button variant="white">Open Message</Button>
      </div> */}

        <div className="mt-4 flex flex-col gap-6 px-2 minDesktop:mt-6 minDesktop:px-0">
          <div>
            <h6 className="mb-2 font-bold ">Campaign Goals and Objective</h6>
            <p className="mb-1 ">
              Increase brand awareness and trust in TechGuru&apos;s latest tech
              products. Drive website traffic and boost sales by providing
              detailed insights into the features and benefits of each product.
              Sponsored posts with affiliate links for additional commission.
            </p>
            <p>
              Enim nulla cursus non mauris vulputate amet tellus amet dui. Enim
              vel risus vel tincidunt interdum{" "}
            </p>
            <ul className="my-8 ml-4 list-disc">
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
              nec.{" "}
            </p>
          </div>
          <div>
            <h6 className="mb-2 font-bold ">Target Audience</h6>
            <ul className="ml-4 list-disc">
              <li>Tech enthusiasts</li>
              <li>Gadget lovers</li>
              <li>Early Tech Adopters</li>
            </ul>
          </div>
          <div>
            <h6 className="mb-2 font-bold ">Campaign Deliverables</h6>
            <ul className="ml-4 list-disc">
              <li>Post a YouTube product review video</li>
              <li>Detailed blog posts</li>
              <li>5 Instagram stories showcasing the products.</li>
            </ul>
          </div>
          <div>
            <h6 className="mb-2 font-bold ">Campaign Channels</h6>
            <div className="flex items-center gap-2"> 
              <CampaignChannels />
            </div>
            <div className="mt-5">
            <Button  label="Apply Now" onClick={setApply}></Button>
            </div>
          </div>
        </div>
    </div>
  );
}
