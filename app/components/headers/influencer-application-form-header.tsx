import { useState } from "react";
/* eslint-disable @next/next/no-img-element */
import ShareCampaignBtn from "@/components/buttons/ShareCampaignBtn";
import { CampaignStatuses } from "@/data/appData";
import { cashIcon, downArrowIcon, shareIcon, UpArrowIcon , UpArrowIconBlue } from "@/helpers/svgs";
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
      className={`border-b pb-6 ${
        userType === "brand"
          ? " rounded-2xl px-5 py-5 lg:text-white md:text-white text-primary md:block md:bg-[url('/images/Background.svg')]"
          : ""
      }`}
    >
  

      <div className="flex justify-between items-center">
     
      <div className="mt-4 flex items-center">
        <img
          src={campaign.image}
          alt={campaign.title}
          className="h-[64px] w-[64px]"
        />
        <div className="ml-4 flex flex-col justify-between py-1">
          <div className="flex items-center gap-4">
          
           <div className="flex justify-between w-full items-center">
          
           <div className="flex flex-grow gap-2 items-center">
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

           <div className="ipadMiniAbove:hidden block justify-end self-end ml-auto"> 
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
      {/* <div className="mt-4 minDesktop:hidden">
        <Button variant="white">Open Message</Button>
      </div> */}

      {showDetails && (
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
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.3708 0.667656C16.3438 0.663923 17.3167 0.673701 18.2895 0.69699L18.5481 0.706323C18.8468 0.71699 19.1415 0.730323 19.4975 0.746323C20.9161 0.81299 21.8841 1.03699 22.7335 1.36632C23.6135 1.70499 24.3548 2.16366 25.0961 2.90499C25.774 3.57113 26.2986 4.37692 26.6335 5.26632C26.9628 6.11566 27.1868 7.08499 27.2535 8.50366C27.2695 8.85832 27.2828 9.15432 27.2935 9.45299L27.3015 9.71166C27.3251 10.6839 27.3354 11.6565 27.3321 12.629L27.3335 13.6237V15.3703C27.3367 16.3433 27.3265 17.3163 27.3028 18.289L27.2948 18.5477C27.2841 18.8463 27.2708 19.141 27.2548 19.497C27.1881 20.9157 26.9615 21.8837 26.6335 22.733C26.2997 23.6233 25.7749 24.4298 25.0961 25.0957C24.4294 25.7734 23.6232 26.298 22.7335 26.633C21.8841 26.9623 20.9161 27.1863 19.4975 27.253C19.1415 27.269 18.8468 27.2823 18.5481 27.293L18.2895 27.301C17.3168 27.3247 16.3438 27.3349 15.3708 27.3317L14.3761 27.333H12.6308C11.6578 27.3363 10.6848 27.3261 9.71212 27.3023L9.45345 27.2943C9.13693 27.2828 8.82048 27.2695 8.50412 27.2543C7.08545 27.1877 6.11745 26.961 5.26678 26.633C4.37703 26.2988 3.5711 25.7741 2.90545 25.0957C2.22685 24.4294 1.70175 23.6231 1.36679 22.733C1.03745 21.8837 0.813452 20.9157 0.746785 19.497C0.731935 19.1806 0.718602 18.8642 0.706785 18.5477L0.700118 18.289C0.675537 17.3163 0.664424 16.3433 0.666785 15.3703V12.629C0.663064 11.6565 0.672842 10.6839 0.696118 9.71166L0.705452 9.45299C0.716118 9.15432 0.729452 8.85832 0.745452 8.50366C0.812118 7.08366 1.03612 6.11699 1.36545 5.26632C1.70062 4.37648 2.22674 3.57092 2.90679 2.90632C3.57198 2.22733 4.3774 1.70175 5.26678 1.36632C6.11745 1.03699 7.08412 0.81299 8.50412 0.746323L9.45345 0.706323L9.71212 0.699656C10.6844 0.675087 11.6569 0.663974 12.6295 0.666323L15.3708 0.667656ZM14.0001 7.33432C13.1168 7.32183 12.2398 7.48502 11.4201 7.81441C10.6004 8.1438 9.85431 8.63283 9.22525 9.25306C8.59618 9.8733 8.09665 10.6124 7.7557 11.4273C7.41475 12.2423 7.23917 13.1169 7.23917 14.0003C7.23917 14.8837 7.41475 15.7583 7.7557 16.5733C8.09665 17.3883 8.59618 18.1273 9.22525 18.7476C9.85431 19.3678 10.6004 19.8568 11.4201 20.1862C12.2398 20.5156 13.1168 20.6788 14.0001 20.6663C15.7682 20.6663 17.4639 19.9639 18.7142 18.7137C19.9644 17.4635 20.6668 15.7678 20.6668 13.9997C20.6668 12.2315 19.9644 10.5359 18.7142 9.28561C17.4639 8.03537 15.7682 7.33432 14.0001 7.33432ZM14.0001 10.001C14.5315 9.9912 15.0594 10.0874 15.5532 10.2839C16.0469 10.4805 16.4966 10.7734 16.8758 11.1457C17.2551 11.518 17.5564 11.9621 17.762 12.4521C17.9677 12.9421 18.0737 13.4682 18.0738 13.9996C18.0739 14.5311 17.9681 15.0572 17.7626 15.5473C17.557 16.0374 17.2559 16.4816 16.8768 16.854C16.4976 17.2264 16.0481 17.5195 15.5544 17.7162C15.0607 17.9129 14.5328 18.0093 14.0015 17.9997C12.9406 17.9997 11.9232 17.5782 11.173 16.8281C10.4229 16.0779 10.0015 15.0605 10.0015 13.9997C10.0015 12.9388 10.4229 11.9214 11.173 11.1712C11.9232 10.4211 12.9406 9.99966 14.0015 9.99966L14.0001 10.001ZM21.0001 5.33432C20.57 5.35154 20.1632 5.53452 19.8649 5.84495C19.5667 6.15538 19.4001 6.56917 19.4001 6.99966C19.4001 7.43014 19.5667 7.84393 19.8649 8.15436C20.1632 8.46479 20.57 8.64777 21.0001 8.66499C21.4421 8.66499 21.8661 8.48939 22.1786 8.17683C22.4912 7.86427 22.6668 7.44035 22.6668 6.99832C22.6668 6.55629 22.4912 6.13237 22.1786 5.81981C21.8661 5.50725 21.4421 5.33166 21.0001 5.33166V5.33432Z" fill="white"/>
</svg>

<svg width="22" height="24" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1335 3.76C16.2221 2.7195 15.7198 1.38324 15.7202 0H11.6002V16.5333C11.5684 17.428 11.1907 18.2755 10.5466 18.8973C9.90242 19.519 9.04214 19.8665 8.14687 19.8667C6.25354 19.8667 4.68021 18.32 4.68021 16.4C4.68021 14.1067 6.89354 12.3867 9.17354 13.0933V8.88C4.57354 8.26667 0.546875 11.84 0.546875 16.4C0.546875 20.84 4.22688 24 8.13354 24C12.3202 24 15.7202 20.6 15.7202 16.4V8.01333C17.3909 9.21313 19.3967 9.85686 21.4535 9.85333V5.73333C21.4535 5.73333 18.9469 5.85333 17.1335 3.76Z" fill="white"/>
</svg>

<svg width="30" height="22" viewBox="0 0 30 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M29.6664 7.94665C29.7323 6.03818 29.3149 4.144 28.453 2.43998C27.8682 1.74078 27.0567 1.26893 26.1597 1.10665C22.4497 0.770012 18.7244 0.632038 14.9997 0.693312C11.2886 0.629257 7.57665 0.762779 3.87971 1.09331C3.1488 1.22627 2.4724 1.5691 1.93304 2.07998C0.733044 3.18665 0.59971 5.07998 0.466377 6.67998C0.272926 9.55673 0.272926 12.4432 0.466377 15.32C0.50495 16.2205 0.639035 17.1144 0.866377 17.9866C1.02714 18.6601 1.35241 19.2831 1.81304 19.8C2.35607 20.3379 3.04822 20.7003 3.79971 20.84C6.67426 21.1948 9.57067 21.3418 12.4664 21.28C17.133 21.3466 21.2264 21.28 26.0664 20.9066C26.8363 20.7755 27.548 20.4127 28.1064 19.8666C28.4797 19.4932 28.7585 19.0361 28.9197 18.5333C29.3965 17.0701 29.6308 15.5388 29.613 14C29.6664 13.2533 29.6664 8.74664 29.6664 7.94665ZM11.9864 14.8V6.54665L19.8797 10.6933C17.6664 11.92 14.7464 13.3066 11.9864 14.8Z" fill="white"/>
</svg>

<svg width="28" height="22" viewBox="0 0 28 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M27.3337 2.73361C26.3314 3.16841 25.2716 3.45583 24.187 3.58695C25.3312 2.90337 26.1887 1.82799 26.6003 0.560279C25.5251 1.20036 24.348 1.65134 23.1203 1.89361C22.2997 1.00371 21.2069 0.411341 20.0134 0.209415C18.8199 0.00748825 17.593 0.207424 16.5254 0.777865C15.4577 1.34831 14.6096 2.25699 14.114 3.36139C13.6184 4.4658 13.5034 5.70347 13.787 6.88028C11.6129 6.77031 9.48625 6.20422 7.5452 5.21876C5.60415 4.23331 3.89212 2.85054 2.52033 1.16028C2.03918 2.0005 1.78635 2.95204 1.78699 3.92028C1.78529 4.81946 2.00595 5.7051 2.42933 6.49836C2.85272 7.29163 3.46568 7.96789 4.21366 8.46695C3.3443 8.44329 2.49351 8.21001 1.73366 7.78695V7.85361C1.74017 9.11347 2.18165 10.3324 2.98341 11.3042C3.78517 12.2761 4.898 12.9411 6.13366 13.1869C5.658 13.3317 5.16416 13.408 4.66699 13.4136C4.32285 13.4096 3.97956 13.3784 3.64033 13.3203C3.99221 14.404 4.67316 15.3511 5.58843 16.0298C6.50369 16.7085 7.60776 17.085 8.74699 17.1069C6.82326 18.6206 4.44817 19.4468 2.00033 19.4536C1.55464 19.4551 1.10931 19.4284 0.666992 19.3736C3.16623 20.9873 6.07874 21.8439 9.05366 21.8403C11.1066 21.8616 13.1432 21.4736 15.0445 20.6991C16.9458 19.9245 18.6737 18.7788 20.1273 17.3289C21.5808 15.8791 22.7309 14.1541 23.5104 12.2548C24.2899 10.3555 24.683 8.31992 24.667 6.26695V5.56028C25.7133 4.78003 26.6156 3.82351 27.3337 2.73361Z" fill="white"/>
</svg>

<svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M26.1996 0.599609H3.79961C2.03961 0.599609 0.599609 2.03961 0.599609 3.79961V26.1996C0.599609 27.9612 2.03961 29.3996 3.79961 29.3996H14.9996V18.1996H11.7996V14.2396H14.9996V10.9596C14.9996 7.49721 16.9388 5.06521 21.0252 5.06521L23.91 5.06841V9.23641H21.9948C20.4044 9.23641 19.7996 10.43 19.7996 11.5372V14.2412H23.9084L22.9996 18.1996H19.7996V29.3996H26.1996C27.9596 29.3996 29.3996 27.9612 29.3996 26.1996V3.79961C29.3996 2.03961 27.9596 0.599609 26.1996 0.599609Z" fill="white"/>
</svg>

<p>+ 2 more</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
