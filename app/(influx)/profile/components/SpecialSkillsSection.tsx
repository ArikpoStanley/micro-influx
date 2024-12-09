import { dot } from "@/helpers/svgs";

export default function SpecialSkillsSection() {
  return (
    <div className="w-full bg-white px-2 py-2 pb-4 md:mx-0 md:my-2 md:rounded-2xl md:px-6 md:shadow xl:w-[45%] minDesktop:pb-4">
      <div className="mb-2 flex items-center justify-between border-b pb-2 md:mb-4">
        <h2 className="font-medium text-primary minDesktop:text-xl">
          Special Skills
        </h2>
      </div>

      <div className="flex flex-col gap-2">
        <ul className="flex items-center gap-2">
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Photography
          </li>{" "}
          {dot()}
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            videography
          </li>{" "}
          {dot()}{" "}
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Live Streaming
          </li>
        </ul>
        <ul className="flex items-center gap-2">
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Podcasting
          </li>{" "}
          {dot()}
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Storytelling
          </li>{" "}
          {dot()}{" "}
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Photography
          </li>
        </ul>
        <ul className="flex items-center gap-2">
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Videography
          </li>{" "}
          {dot()}
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Live Stream
          </li>{" "}
          {dot()}{" "}
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Podcasting
          </li>
        </ul>

        <ul className="flex items-center gap-2">
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Videography
          </li>{" "}
          {dot()}
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Live Stream
          </li>{" "}
          {dot()}{" "}
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Podcasting
          </li>
        </ul>

        <ul className="flex items-center gap-2">
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Videography
          </li>{" "}
          {dot()}
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Live Stream
          </li>{" "}
          {dot()}{" "}
          <li className="text-[1rem] font-medium text-navyBlueNormal">
            Podcasting
          </li>
        </ul>
      </div>
    </div>
  );
}
