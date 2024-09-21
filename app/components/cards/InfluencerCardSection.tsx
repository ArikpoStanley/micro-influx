import React from 'react'
import InfluencerCard from './InfluencerCard'

function InfluencerCardSection() {
    return (
        <div>
            {
                Array(5).fill(0).map((item, idx) => (
                    <InfluencerCard key={idx} />
                ))
            }
        </div>
    )
}

export default InfluencerCardSection