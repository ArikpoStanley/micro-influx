
import React from "react";
import ChatHeaderCard from "./chatHeaderCard";

export default function Chat() {
  const chatHeaderData = {
    campaignTitle: "Campaign Title",
    brandName: "Brand Name",
    image: "/images/campaign1.png",
  };

  return (
    <div className="px-6">
      <div className="pb-1 border-b -mx-7 px-6 ">
  
          
          <ChatHeaderCard data={chatHeaderData}/>
          
          
      
      </div>
    </div>
  );
}
