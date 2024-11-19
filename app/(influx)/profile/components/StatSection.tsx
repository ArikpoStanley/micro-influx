import BarChart from "@/components/BarChart/BarChart";
import { linkIcon } from "@/helpers/svgs";

export default function StatSection() {
  return (
    <div className="col-span-1 -mx-5 h-min w-full bg-white px-6 py-2 minDesktop:mx-0 minDesktop:my-2 minDesktop:rounded-2xl minDesktop:py-4 minDesktop:shadow">
      <div className="mb-6 flex items-center justify-between border-b py-4">
        <h1 className="font-medium text-primary minDesktop:text-xl">
          Financial Overview
        </h1>
        <a className="flex items-center gap-2 text-[#0D98FE]" href="#">
          <p className="text-[13px] minDesktop:text-base">
            View all Transaction
          </p>
          <div>{linkIcon()}</div>
        </a>
      </div>
      <BarChart />
    </div>
  );
}
