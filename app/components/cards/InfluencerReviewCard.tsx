import { Image } from "antd";

import { dot, starFill, starOutline } from "@/helpers/svgs";

export default function InfluencerReviewCard() {
  return (
    <div className="mb-4 border-t px-2 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-between gap-2">
          <Image
            src="/images/oliviaDp.png"
            height={40}
            width={40}
            alt="Influencer display"
          />
          <div className="">
            <h6 className="text-base font-bold text-blueDarker">John Smith</h6>
            <div className="flex items-center gap-2 text-sm font-medium text-whiteDarker">
              <p className="">Lifestyle Influencer</p>
              <div>{dot()}</div>
              <p>Nov 12</p>
            </div>
          </div>
        </div>
        <div className="hidden items-center gap-2 minDesktop:flex">
          {Array(4)
            .fill(0)
            .map((_, index: number) => (
              <div key={index} className="h-4 w-4">
                {starFill()}
              </div>
            ))}
          {Array(1)
            .fill(0)
            .map((_, index: number) => (
              <div key={index} className="h-4 w-4">
                {starOutline()}
              </div>
            ))}
          <p className="font-sf text-sm font-medium leading-[1.4rem]">4.0</p>
        </div>
        <div className="flex items-center gap-2 minDesktop:hidden">
          {Array(1)
            .fill(0)
            .map((_, index: number) => (
              <div key={index} className="h-4 w-4">
                {starFill()}
              </div>
            ))}
          {/* {Array(1).fill(0).map((_, index: number) => (<div key={index}>{starOutline()}</div>))} */}
          <p className="text-sm font-medium text-blueDarker">4.0</p>
        </div>
      </div>
      <p className="mt-4 text-base font-medium text-navyBlueNormal">
        Felis ullamcorper commodo sed turpis urna. Et euismod libero suspendisse
        nibh eu dignissim. Elementum et dolor elementum egestas id viverra elit
        nibh dolor. Cras adipiscing vitae enim sed amet pharetra sed viverra
        vitae. Etiam magna vitae enim et lacus gravida nullam.
      </p>
    </div>
  );
}
