import InfluencerReviewCard from '@/components/cards/InfluencerReviewCard'

export default function InfluencerReviewSection() {
  return (
    <div className='grid grid-cols-3 gap-4'>
        <div className='col-span-2 bg-white my-2 shadow rounded-2xl py-4 px-6'>
          <div className='flex justify-between items-center py-4'>
            <h1 className='text-primary text-xl font-medium'>Influencer Review</h1>
          </div>
          {[0,1,2,3,].map((item: number) => <InfluencerReviewCard key={item} />)}
        </div>
      </div>
  )
}
