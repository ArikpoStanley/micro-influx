import PreviousCollaborationCard from "@/components/cards/PreviousCollaborationCard";
import React from "react";


export default function PreviousCollaboration() {
  return (
    <div className="col-span-1 mx-0 my-2 minDesktop:max-h-[396px] minDesktop:w-[90%] bg-white px-2 md:-mx-5 minDesktop:mx-0 minDesktop:rounded-lg minDesktop:py-4 minDesktop:shadow">
      <div className="mb-6 flex items-center justify-between border-b py-4">
        <h1 className="font-medium text-primary minDesktop:text-xl">
          Previous Collaborations
        </h1>
        
      </div>
      {[0, 1, 2, 3, 4, 5,].map((item: number) => (
        <PreviousCollaborationCard key={item} />
      ))}
    </div>
  );
}
