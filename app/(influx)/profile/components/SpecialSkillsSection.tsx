import { dot } from "@/helpers/svgs";

export default function SpecialSkillsSection() {
  return (
    <div className="-mx-5 w-[412px] bg-white px-6 py-2 minDesktop:mx-0 minDesktop:my-2 minDesktop:rounded-2xl minDesktop:py-4 minDesktop:shadow">
      <div className="mb-6 flex items-center justify-between border-b py-2">
        <h1 className="font-medium text-primary minDesktop:text-xl">
          Special skills
        </h1>
      </div>

      <div className="flex flex-col gap-2">
        <ul className="flex items-center gap-2">
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Photography
          </li>{" "}
          {dot()}
          <li className="text-[16px] font-medium text-navyBlueNormal">
            videography
          </li>{" "}
          {dot()}{" "}
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Live Streaming
          </li>
        </ul>
        <ul className="flex items-center gap-2">
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Podcasting
          </li>{" "}
          {dot()}
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Storytelling
          </li>{" "}
          {dot()}{" "}
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Photography
          </li>
        </ul>
        <ul className="flex items-center gap-2">
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Videography
          </li>{" "}
          {dot()}
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Live Stream
          </li>{" "}
          {dot()}{" "}
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Podcasting
          </li>
        </ul>

        <ul className="flex items-center gap-2">
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Videography
          </li>{" "}
          {dot()}
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Live Stream
          </li>{" "}
          {dot()}{" "}
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Podcasting
          </li>
        </ul>

        <ul className="flex items-center gap-2">
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Videography
          </li>{" "}
          {dot()}
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Live Stream
          </li>{" "}
          {dot()}{" "}
          <li className="text-[16px] font-medium text-navyBlueNormal">
            Podcasting
          </li>
        </ul>
      </div>
    </div>
  );
}
