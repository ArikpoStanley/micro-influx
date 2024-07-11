import { filterIcon } from '@/helpers/svgs'
import React from 'react'

export default function FilterBtn() {
  return (
    <button className='flex items-center gap-2 text-primary bg-blueLight'>
        <div>{filterIcon()}</div>
        <p>Filters</p>
    </button>
  )
}
