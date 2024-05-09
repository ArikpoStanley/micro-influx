'use client'

import React, { useState } from 'react'
import ExploreHeader from './components/ExploreHeader'
import { DisplayOptions } from '../types'

export default function ExploreCampaignsSection() {
    const [display, setDisplay] = useState<DisplayOptions>('tiles')
  return (
    <div className='mt-4'>
        <ExploreHeader />
    </div>
  )
}
