import InfluencerReviewCard from "@/components/cards/InfluencerReviewCard";

export default function InfluencerReviewSection() {
  return (
    <div className="col-span-2 bg-white py-4 md:my-2 md:rounded-2xl md:px-6 md:shadow">
      <div className="flex items-center justify-between py-4">
        <h1 className="text-base font-medium text-blueDarker">Brands Review</h1>
      </div>
      {[0, 1, 2, 3].map((item: number) => (
        <InfluencerReviewCard key={item} />
      ))}
    </div>
  );
}
