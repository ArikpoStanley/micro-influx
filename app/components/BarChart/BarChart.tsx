import React from "react";

import { faker } from "@faker-js/faker";
import { GoDotFill } from "react-icons/go";
import { BiChevronDown } from "react-icons/bi";
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

import { dot } from "@/helpers/svgs";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  plugins: {
    // title: {
    //   display: true,
    //   text: 'Chart.js Bar Chart - Stacked',
    // },
  },
  responsive: true,
  scales: {
    x: {
      stacked: true,
    },
    y: {
      stacked: true,
    },
  },
};

const labels = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "June",
  "July",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];

export const data = {
  labels,
  datasets: [
    {
      label: "Total Payout",
      data: labels.map(() => faker.number.int({ min: 0, max: 1000 })),
      backgroundColor: "#0D98FE",
    },
    {
      label: "Total Fund in Escrow",
      data: labels.map(() => faker.number.int({ min: 0, max: 1000 })),
      backgroundColor: "#0A72BF",
    },
  ],
};

export default function BarChart() {
  return (
    <div className="w-full">
      <div className="my-2 flex flex-wrap gap-3 lg:gap-16 minDesktop:gap-16">
        <div className="flex justify-around lg:gap-16 gap-10 minDesktop:gap-16">
        <div >
          <p className="text-[11px] text-[#595959] fold:text-[13px]">
            Total Expenditure
          </p>
          <h2 className="text-[18px] font-medium text-primary fold:text-2xl minDesktop:text-[31px]">
            $628k
          </h2>
        </div>

        <div>
          <p className="text-[11px] text-[#595959] fold:text-[13px]">
            Funds In Escrow
          </p>
          <h2 className="text-xl font-medium text-primary fold:text-2xl minDesktop:text-[31px]">
            $628k
          </h2>
        </div>

        <div>
          <p className="text-[11px] text-[#595959] fold:text-[13px]">
            Total Payout
          </p>
          <h2 className="text-xl font-medium text-primary fold:text-2xl minDesktop:text-[31px]">
            $628k
          </h2>
        </div>
        </div>

        <div className="flex flex-row lg:flex-col items-baseline gap-5 lg:gap-0 lg-mb-0 mb-5">
          <p className="lg:text-[11px] text-[10px] text-[#0D1821] fold:text-[13px] flex items-center gap-2 font-medium">
            <GoDotFill color="#0D98FE" />
            Total Payout
          </p>
          <h2 className="lg:text-[11px] text-[10px] text-[#0D1821] mt-2 fold:text-[13px] flex items-center gap-2 font-medium">
          <GoDotFill color="#053559" />
          Total Fund in Escrow
          </h2>
        </div>

      </div>
      <div className="float-end items-center lg:flex hidden">
        <p className="text-[#053559] text-[16px] font-bold">2034</p>
        <BiChevronDown size={30} color="#053559" />
      </div>
      <Bar options={options} data={data} />
      <div className="mt-6 flex flex-col gap-2 border-t py-6 pr-4 text-[12px] minDesktop:flex-row minDesktop:items-center">
        <h6 className="font-bold text-primary">January Summary:</h6>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[#595959]">Total Payout</p>
          <div className="hidden minDesktop:block">{dot()}</div>
          <p className="font-bold text-primary">$500</p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="text-[#595959]">Total Fund in Escrow</p>
          <div className="hidden minDesktop:block">{dot()}</div>
          <p className="font-bold text-primary">$350</p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="text-[#595959]">Total Expenditure</p>
          <div className="hidden minDesktop:block">{dot()}</div>
          <p className="font-bold text-primary">$850</p>
        </div>
      </div>
    </div>
  );
}
