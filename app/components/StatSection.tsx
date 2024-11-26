import { TbExternalLink } from "react-icons/tb";

import BarChart from "@/components/BarChart/BarChart";

import { CustomLink } from "./texts";

export default function StatSection() {
  return (
    <div className="col-span-2 h-max w-full bg-white px-2 py-2 md:my-2 md:rounded-2xl md:px-6 md:shadow minDesktop:mx-0 minDesktop:py-4">
      <div className="mb-6 flex items-center justify-between border-b py-4">
        <h1 className="font-medium text-primary minDesktop:text-xl">
          Financial Overview
        </h1>
        <CustomLink
          href={"#"}
          rightIcon={<TbExternalLink className="size-4 text-blueNormal" />}
        >
          View all Transaction
        </CustomLink>
      </div>
      <BarChart />
    </div>
  );
}
