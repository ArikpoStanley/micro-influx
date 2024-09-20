import { TbExternalLink } from "react-icons/tb";

import BarChart from "@/components/BarChart/BarChart";

import { CustomLink } from "./texts";

export default function StatSection() {
  return (
    <div className="col-span-2 -mx-5 bg-white px-6 py-2 minDesktop:mx-0 minDesktop:my-2 minDesktop:rounded-2xl minDesktop:py-4 minDesktop:shadow">
      <div className="mb-6 flex items-center justify-between border-b py-4">
        <h1 className="font-medium text-primary minDesktop:text-xl">
          Financial Overview
        </h1>
        <CustomLink
          href={"#"}
          rightIcon={<TbExternalLink className="size-4 text-blueNormal" />}
        >
          View All Transaction
        </CustomLink>
      </div>
      <BarChart />
    </div>
  );
}
