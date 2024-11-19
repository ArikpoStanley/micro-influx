import PreviousCollaborationCard from "@/components/cards/PreviousCollaborationCard";

export default function PreviousCollaboration() {
  return (
    <div className="col-span-1 min-w-[21.75rem] bg-white px-2 md:my-2 md:rounded-2xl md:px-4 md:py-4 md:shadow xl:w-[21.75rem] 2xl:px-6 minDesktop:max-h-max">
      <div className="flex items-center justify-between border-b pb-3 pt-4">
        <h1 className="font-medium text-primary minDesktop:text-xl">
          Previous Collaborations
        </h1>
      </div>
      {[0, 1, 2, 3, 4, 5].map((item: number) => (
        <PreviousCollaborationCard key={item} />
      ))}
    </div>
  );
}
