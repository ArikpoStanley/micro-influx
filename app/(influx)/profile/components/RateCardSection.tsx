import RateCard from "@/components/cards/RateCards";

export default function RateCardSection() {
  return (
    <div className="col-span-1 mx-0 my-2 bg-white px-2 md:mx-0 md:rounded-2xl md:px-6 md:py-4 md:shadow">
      <div className="mb-6 flex items-center border-b py-4">
        <h1 className="font-medium text-primary minDesktop:text-xl">
          My Rate Cards
        </h1>
      </div>
      <div className="flex flex-col gap-2 xl:flex-row xl:justify-center xl:gap-4">
        <RateCard />
        <RateCard />
        <RateCard />
        <RateCard />
        <RateCard />
      </div>
    </div>
  );
}
