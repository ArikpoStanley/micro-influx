import InfluencerReviewCard from '@/components/cards/InfluencerReviewCard'

export default function InfluencerReviewSection() {
  return (
    <div className='col-span-2 bg-white my-2 minDesktop:shadow minDesktop:rounded-2xl -mx-5 minDesktop:mx-0 py-4 px-6'>
      <div className='flex justify-between items-center py-4'>
        <h1 className='text-blueDarker text-base font-medium'>Influencers Review</h1>
      </div>
      {[0, 1, 2, 3,].map((item: number) => <InfluencerReviewCard key={item} />)}
    </div>
  )
}
