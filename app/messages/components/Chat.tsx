import React, { useState } from "react";
import ChatHeaderCard from "@/messages/components/chatHeaderCard";
import "react-chat-elements/dist/main.css";
import { MessageBox } from "react-chat-elements";
import ChatMessage from "./ChatMessage";
import ChatDay from "./ChatDay";
import UserChatMessage from "./UserChatMessage";
import { RichTextEditor, PasswordField } from "@/components/inputs";



const messageBoxProps: any = {
  id: "1",
  position: "left",
  type: "text",
  title: "Precious",
  text: "Here is a text type message box",
  notch: false,
  focus: false,
  avatar: false,
  className: "border-red-300 text-blueDarker p-4 rounded-md overflow-x-unset chats", // Tailwind classes for styling
};

const userBoxProps: any = {
  id: "1",
  position: "right",
  type: "text",
  title: "Temidayo",
  text: "Here is a text type message box",
  status: "read",
  date: new Date(),
  notch: false,
  focus: false,
  avatar: false,
  className: "border-red-300 text-whiteDarker p-4 rounded-md overflow-x-unset user", // Tailwind classes for styling
};

const fileMessageBoxProps: any = {
  position: "right",
  type: "file",
  title: "Victory",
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
  className: "rounded-md overflow-x-unset file", // Tailwind classes for styling
};

const photoMessageBoxProps: any = {
  position: "left",
  type: "photo",
  title: "Tunere",
  date: new Date(),
  status: "sent",
  data: {
    uri: "https://picsum.photos/200/200",
  },
  notch: false,
  focus: false,
  avatar: false,
  className: "rounded-md overflow-x-unset photo", // Tailwind classes for styling
};

type Props = {
  setActiveChat: any;
}

export default function Chat(props: Props) {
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
    <div className="">
      <div className="pb-1 border-b bg-white rounded-tr-lg py-4 minDesktop:px-6">
        <ChatHeaderCard data={chatHeaderData} setActiveChat={props.setActiveChat} />
      </div>
      <div className="flex flex-col space-y-2 px-4 py-2 max-h-[65vh] overflow-y-auto chat bg-[#f2f2f2]">
        <MessageBox {...messageBoxProps} />
        <ChatDay day={sampleDate} />
        <MessageBox {...userBoxProps} />
        <MessageBox {...messageBoxProps} />
        <MessageBox {...fileMessageBoxProps} />
        <MessageBox {...photoMessageBoxProps} />
      </div>
        <div className="w-full px-5 py-3 shadow-lg rounded-br-xl bg-white">
          <RichTextEditor />
        </div>
    </div>
  );
}
