import InfluencerReviewCard from "@/components/cards/InfluencerReviewCard";

export default function InfluencerReviewSection() {
  return (
    <div className="col-span-2 w-full bg-white px-2 md:mx-0 md:my-2 md:rounded-2xl md:px-6 md:py-4 md:shadow">
      <div className="flex items-center justify-between py-4">
        <h1 className="text-xl font-medium text-primary">Influencer Review</h1>
      </div>
      {[0, 1, 2, 3].map((item: number) => (
        <InfluencerReviewCard key={item} />
      ))}
    </div>
  );
}
