import { filterIcon } from '@/helpers/svgs'
import React from 'react'

export default function FilterBtn() {
  return (
    <button className='flex items-center gap-2 text-primary bg-blueLight rounded-lg h-[41px] mt-2 px-2'>
        <div>{filterIcon()}</div>
        <p>Filters</p>
    </button>
  )
}
