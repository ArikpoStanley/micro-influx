import { Button } from "@/components/buttons";
import ActiveAccountCard from "@/components/cards/ActiveAccountCard";

export default function ActiveAccount({
  isBrand = false,
}: {
  isBrand?: boolean;
}) {
  return (
    <div className="col-span-1 mx-0 my-2 h-full w-full bg-white px-2 py-4 md:mx-0 md:rounded-2xl md:shadow">
      <div className="mb-2 flex items-center justify-between gap-2 border-b px-2 md:mb-1 md:gap-10 md:px-4 md:py-4 xl:px-4 2xl:px-6">
        <h1 className="whitespace-nowrap text-[16px] font-medium text-primary minDesktop:text-xl">
          Active Account
        </h1>
        <Button
          className={`mb-1 w-min whitespace-nowrap py-2 text-[0.875rem] md:mb-0 ${isBrand ? "" : "minDesktop:hidden"}`}
        >
          View Audience Demography
        </Button>
      </div>
      <div className="chat h-[90%] w-full overflow-y-scroll px-2 md:px-4 xl:px-3 2xl:px-6">
        {!isBrand ? (
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(
            (item: number) => <ActiveAccountCard key={item} />
          )
        ) : (
          <div className="grid w-full grid-cols-[repeat(auto-fit,_minmax(18.4375rem,_1fr))] gap-[1.625rem] py-4 md:py-6">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item: number) => (
              <ActiveAccountCard key={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
