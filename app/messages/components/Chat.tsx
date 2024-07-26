import React from "react";
import ChatHeaderCard from "@/messages/components/chatHeaderCard";
import "react-chat-elements/dist/main.css";
import { MessageBox } from "react-chat-elements";
import ChatMessage from "./ChatMessage";
import ChatDay from "./ChatDay";
import UserChatMessage from "./UserChatMessage";

export default function Chat() {
  const chatHeaderData = {
    campaignTitle: "Campaign Title",
    brandName: "Brand Name",
    image: "/images/campaign1.png",
  };

  const sampleChatData = {
    message:
      "Strong portfolio to be presented and defended during interview Hands-on experience creating wireframes, prototypes, storyboards, user flows, etc.ience creating wireframes, prot",
  };

  const messageData = {
    message:
      "Strong portfolio to be presented and defended during interview Hands-on experience creating wireframes, prototypes, storyboards, user flows, etc.ience creating wireframes, prot",
    day: new Date(), // or a timestamp number
  };

  

  const sampleDate = new Date();

  return (
    <div >
      <div className="pb-1 border-b bg-[#FFFFFF]/[0.4] rounded-tr-lg px-6">
        <ChatHeaderCard data={chatHeaderData} />
      </div>
      <div className="flex flex-col space-y-2 px-4 max-h-[70vh] overflow-y-auto chat">
        {/* Align messages to the left */}
        <ChatMessage chatData={sampleChatData} />
        <ChatDay day={sampleDate} />
        <UserChatMessage userMessageData={messageData} />
        <ChatMessage chatData={sampleChatData} />
        <ChatMessage chatData={sampleChatData} />
        <ChatDay day={sampleDate} />
        <UserChatMessage userMessageData={messageData} />
        <ChatMessage chatData={sampleChatData} />
        <ChatMessage chatData={sampleChatData} />
        <ChatDay day={sampleDate} />
        <UserChatMessage userMessageData={messageData} />
        <ChatMessage chatData={sampleChatData} />
        <ChatMessage chatData={sampleChatData} />
        <ChatDay day={sampleDate} />
        <UserChatMessage userMessageData={messageData} />
        <ChatMessage chatData={sampleChatData} />
        <ChatMessage chatData={sampleChatData} />
        <ChatDay day={sampleDate} />
        <UserChatMessage userMessageData={messageData} />
        <ChatMessage chatData={sampleChatData} />
      </div>

    </div>
  );
}
