import BarChart from '@/components/BarChart/BarChart'
import { dot, linkIcon } from '@/helpers/svgs'

export default function StatSection() {
  return (
    <div className='col-span-2 bg-white minDesktop:my-2 -mx-5 minDesktop:mx-0 minDesktop:shadow minDesktop:rounded-2xl py-2 minDesktop:py-4 px-6'>
          <div className='flex justify-between items-center mb-6 py-4 border-b'>
            <h1 className='text-primary minDesktop:text-xl font-medium'>Financial Overview</h1>
            <a className='text-[#0D98FE] flex items-center gap-2' href="#">
              <p className='text-[13px] minDesktop:text-base'>View All Transaction</p>
              <div>{linkIcon()}</div>
            </a>
          </div>
          <BarChart />
        </div>
  )
}
