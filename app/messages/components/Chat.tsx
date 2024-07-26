import React from "react";
import ChatHeaderCard from "@/messages/components/ChatHeaderCard";
import "react-chat-elements/dist/main.css";
import { MessageBox } from "react-chat-elements";
import ChatMessage from "./ChatMessage";
import ChatDay from "./ChatDay";
import UserChatMessage from "./UserChatMessage";

const messageBoxProps: any = {
  id: "1",
  position: "left",
  type: "text",
  title: "Message Box Title",
  text: "Here is a text type message box",
  notch: false,
  focus: false,
  avatar: false,
  replyButton: true,
  removeButton: true,
  className: "border-red-300 text-blueDarker p-4 rounded-md chats  ", // Tailwind classes for styling
};

const userBoxProps: any = {
  id: "1",
  position: "right",
  type: "text",
  title: "Message Box Title",
  text: "Here is a text type message box",
  status: "read",
  date: new Date(),
  notch: false,
  focus: false,
  avatar: false,
  replyButton: true,
  removeButton: true,
  className: "border-red-300 text-whiteDarker p-4 rounded-md user  ", // Tailwind classes for styling
};

const fileMessageBoxProps: any = {
  position: "right",
  type: "file",
  title: "Esra",
  date: new Date(),
  status: "read",
  text: "Sample PDF",
  data: {
    uri: "https://www.sample-videos.com/pdf/Sample-pdf-5mb.pdf",
    status: {
      click: false,
      loading: 0,
    },
  },
  notch: false,
  focus: false,
  avatar: false,
  replyButton: true,
  removeButton: true,
  className: "border-red-300 text-blueDarker p-4 rounded-md file", // Tailwind classes for styling
};

const photoMessageBoxProps: any = {
  position: "left",
  type: "photo",
  title: "Kursat",
  date: new Date(),
  status: "sent",
  data: {
    uri: "https://picsum.photos/200/200",
  },
  notch: false,
  focus: false,
  avatar: false,
  replyButton: true,
  removeButton: true,
  className: "border-red-300 text-blueDarker p-4 rounded-md photo", // Tailwind classes for styling
};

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
    <div>
      <div className="pb-1 border-b bg-[#FFFFFF]/[0.4] rounded-tr-lg px-6">
        <ChatHeaderCard data={chatHeaderData} />
      </div>
      <div className="flex flex-col space-y-2 px-4 max-h-[70vh] overflow-y-auto chat ">
        {/* Align messages to the left */}
        {/* <ChatMessage chatData={sampleChatData} />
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
        <ChatMessage chatData={sampleChatData} /> */}
        <MessageBox {...messageBoxProps} />
        <ChatDay day={sampleDate} />
        <MessageBox {...userBoxProps} />
        <MessageBox {...messageBoxProps} />
        <MessageBox {...fileMessageBoxProps} />
        <MessageBox {...photoMessageBoxProps} />
      </div>
    </div>
  );
}
