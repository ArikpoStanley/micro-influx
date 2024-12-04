import { Image } from "antd";
import { useState } from "react";
import { Button } from "@/components/Button";
import { backArrow, dot, menuIcon, upArrow } from "@/helpers/svgs";
import Link from 'next/link';


// when setActiveChat is clicked, it will set the current chat to active
interface ChatHeaderProps {
  data: {
    campaignTitle: string;
    brandName: string;
    image: string;
  };
  setActiveChat: (chat: null) => void;
  showModal: () => void;
}

export default function ChatHeaderCard({
  data,
  setActiveChat,
  showModal,
}: ChatHeaderProps) {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  // const router = useRouter();
  const toggleDropdown = () => setDropdownOpen(!isDropdownOpen);
  const currentURL = window.location.href; 
  const param = currentURL.includes("brand");

  return (
    <div className="flex cursor-pointer items-center justify-between pr-4">
      <div className="flex items-center gap-2">
        <div className="flex items-center">
 
          <button
            className="minDesktop:hidden"
            onClick={() => setActiveChat(null)}
          >
            {backArrow()}
            </button>
          <Image
            src={data.image}
            alt={data.campaignTitle}
            width={60}
            preview={false}
          />
        </div>
        <div className="flex flex-col gap-2 pb-0">
          <p className="text-base font-bold leading-6 text-primary">
            {data.campaignTitle}
          </p>

          <div className="flex gap-2 items-center">
            <p className="text-xs font-normal text-grayish">{data.brandName}</p>
            {param && (
              <div className="relative flex gap-2 items-center">
                {dot()}
                <div
                  className="flex lg:gap-2 gap-1 bg-blueLight rounded-md px-1 items-center cursor-pointer"
                  onClick={toggleDropdown}
                >
                  <p className="text-primary font-normal lg:text-[16px] text-[10px]">
                    Active Influencers Name
                  </p>
                  <p className="text-primary">{upArrow()}</p>
                </div>

                {isDropdownOpen && (
                  <div className="absolute chat md:top-8 top-6 left-0 bg-white shadow-lg rounded-md p-2 md:p-4 w-[200px] md:w-[320px] max-h-[200px] md:max-h-[350px] overflow-y-auto z-10">
                    <div>
                      
                    <svg 
                    className="absolute md:top-7 top-5 md:left-5" 
                    width="14" 
                    height="15" 
                    viewBox="0 0 14 15" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.0001 13.5001L10.1048 10.6048M10.1048 10.6048C10.6001 10.1095 10.9929 9.52159 11.261 8.8745C11.529 8.22742 11.6669 7.53387 11.6669 6.83347C11.6669 6.13307 11.529 5.43953 11.261 4.79244C10.9929 4.14535 10.6001 3.5574 10.1048 3.06214C9.60955 2.56688 9.02159 2.17402 8.3745 1.90599C7.72742 1.63795 7.03387 1.5 6.33347 1.5C5.63307 1.5 4.93953 1.63795 4.29244 1.90599C3.64535 2.17402 3.0574 2.56688 2.56214 3.06214C1.56192 4.06236 1 5.41895 1 6.83347C1 8.248 1.56192 9.60458 2.56214 10.6048C3.56236 11.605 4.91895 12.1669 6.33347 12.1669C7.748 12.1669 9.10458 11.605 10.1048 10.6048Z" 
                    stroke="#053559" 
                    stroke-width="1.5" 
                    stroke-linecap="round" 
                    stroke-linejoin="round"/>
                    </svg>

                    <input
                      type="text"
                      placeholder="Search"
                      className="w-full p-2 pl-6 text-primary outline-0 rounded-md "
                    />
                    </div>
                    {[...Array(6)].map((_, index) => (
                    <ul className="space-y-4 py-2 md:py-3 border-b">
                          <li
                            className="flex items-center justify-between"
                          >
                            <div className="flex items-center gap-2">
                              <Image
                                src={data.image} // Replace with actual image URLs
                                alt={data.campaignTitle}
                                width={40}
                                preview={false}
                              />
                              <p className="text-primary font-medium">{data.brandName}</p>
                            </div>
                            <span className="text-gray-500 bg-lightBlue text-[9px] px-1 rounded-sm">3</span>
                          </li>
                    </ul>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="hidden minDesktop:block">
        <Button
          label={param ? "Review Campaign Report" : "Submit Report"}
          onClick={showModal}
        />
      </div>
      <div className="block minDesktop:hidden">
        <button className="text-primary" onClick={showModal}>
          {menuIcon()}
        </button>
      </div>
    </div>
  );
}
