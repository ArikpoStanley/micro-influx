import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { faker } from '@faker-js/faker';
import { dot } from '@/helpers/svgs';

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

const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];

export const data = {
  labels,
  datasets: [
    {
      label: 'Total Payout',
      data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
      backgroundColor: '#0D98FE',
    },
    {
      label: 'Total Fund in Escrow',
      data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
      backgroundColor: '#0A72BF',
    },
  ],
};

export default function BarChart() {
  return (
  <div className='w-full'>
    <div className='flex gap-8 minDesktop:gap-16 my-2'>
      <div>
        <p className='text-[11px] fold:text-[13px] text-[#595959]'>Total Expenditure</p>
        <h2 className='text-xl fold:text-2xl minDesktop:text-[31px] font-medium text-primary'>$628k</h2>
      </div>

      <div>
        <p className='text-[11px] fold:text-[13px] text-[#595959]'>Funds In Escrow</p>
        <h2 className='text-xl fold:text-2xl minDesktop:text-[31px] font-medium text-primary'>$628k</h2>
      </div>

      <div>
        <p className='text-[11px] fold:text-[13px] text-[#595959]'>Total Payout</p>
        <h2 className='text-xl fold:text-2xl minDesktop:text-[31px] font-medium text-primary'>$628k</h2>
      </div>
    </div>
    <Bar options={options} data={data} />
    <div className='minDesktop:flex-row flex-col flex minDesktop:items-center gap-4 text-[12px] py-6 border-t mt-6 pr-4'>
            <h6 className='text-primary font-bold'>January Summary:</h6>
            <div className='flex items-center justify-between gap-2'>
              <p className='text-[#595959]'>Total Payout</p>
              <div className='hidden minDesktop:block'>{dot()}</div>
              <p className='font-bold text-primary'>$500</p>
            </div>

            <div className='flex items-center justify-between gap-2'>
              <p className='text-[#595959]'>Total Fund in Escrow</p>
              <div className='hidden minDesktop:block'>{dot()}</div>
              <p className='font-bold text-primary'>$350</p>
            </div>

            <div className='flex items-center justify-between gap-2'>
              <p className='text-[#595959]'>Total Expenditure</p>
              <div className='hidden minDesktop:block'>{dot()}</div>
              <p className='font-bold text-primary'>$850</p>
            </div>
          </div>
  </div>);
}
