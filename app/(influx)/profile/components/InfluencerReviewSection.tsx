import InfluencerReviewCard from "@/components/cards/InfluencerReviewCard";

export default function InfluencerReviewSection() {
  return (
    <div className="col-span-2 -mx-5 my-2 bg-white px-6 py-4 minDesktop:mx-0 minDesktop:rounded-2xl minDesktop:shadow">
      <div className="flex items-center justify-between py-4">
        <h1 className="text-base font-medium text-blueDarker">
          Influencers Review
        </h1>
      </div>
      {[0, 1, 2, 3].map((item: number) => (
        <InfluencerReviewCard key={item} />
      ))}
    </div>
  );
}
