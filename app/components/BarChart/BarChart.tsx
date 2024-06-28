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
    <div className='flex gap-16 my-2'>
      <div>
        <p className='text-[13px] text-[#595959]'>Total Expenditure</p>
        <h2 className='text-[31px] font-medium text-primary'>$628k</h2>
      </div>

      <div>
        <p className='text-[13px] text-[#595959]'>Total Expenditure</p>
        <h2 className='text-[31px] font-medium text-primary'>$628k</h2>
      </div>

      <div>
        <p className='text-[13px] text-[#595959]'>Total Expenditure</p>
        <h2 className='text-[31px] font-medium text-primary'>$628k</h2>
      </div>

      <div>
        <p className='text-[13px] text-[#595959]'>Total Payout</p>
        <h2 className='text-[31px] font-medium text-primary'>$628k</h2>
      </div>
    </div>
    <Bar options={options} data={data} />
  </div>);
}
