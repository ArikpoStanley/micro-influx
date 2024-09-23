import React from 'react'
import InfluencerCard from './InfluencerCard'
import InfluencerCardGrid from './InfluencerCardGrid'

function InfluencerCardSection() {
    return (
        <div className='grid grid-cols-2 md:grid-cols-2 2xl:grid-cols-3 gap-4'>
            {
                Array(5).fill(0).map((item, idx) => (
                    // <InfluencerCard key={idx} />
                    <InfluencerCardGrid key={idx} />
                ))
            }
        </div>
    )
}

export default InfluencerCardSection