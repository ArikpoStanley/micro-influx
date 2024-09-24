'use client'
import { useState } from 'react'
import ViewSwitch from '../buttons/ViewSwitch'
import Badge from '../texts/Badge'
import InfluencerCard from './InfluencerCard'
import InfluencerCardGrid from './InfluencerCardGrid'

type View = 'list' | 'grid'

function InfluencerCardSection() {
    const [viewMode, setViewMode] = useState<View>('list');
    const handleViewModeChange = (newView: View) => {
        setViewMode(newView);
    };

    const advancedFilters = [
        {
            name: 'Category',
            description: 'Tech Influencer'
        },
        {
            name: 'Location',
            description: 'World Wide'
        },
    ]

    return (

        <>
            <div className='flex justify-between items-center my-4'>
                <div className='flex md:flex-row gap-4 items-center flex-col'>
                    <p className='text-base text-blueDarker font-normal'>Advance Filter:</p>
                    <div className='flex justify-center items-center gap-2 flex-wrap'>
                        {advancedFilters.map((item, idx) => (
                            <Badge key={idx} className='text-sm md:text-base'>{item.name}: {item.description}</Badge>
                        ))}
                    </div>
                </div>
                <ViewSwitch toggleView={handleViewModeChange} />
            </div>

            <div className={`${viewMode === "grid" ? "grid grid-cols-2 md:grid-cols-2 2xl:grid-cols-3 " : 'flex flex-col'} gap-4`}>
                {
                    Array(5).fill(0).map((item, idx) => viewMode === "grid" ? (<InfluencerCardGrid key={idx} />) : (<InfluencerCard key={idx} />))
                }
            </div>
        </>
    )
}

export default InfluencerCardSection