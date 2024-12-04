import React, { useState } from "react";
import "react-chat-elements/dist/main.css";

import { RichTextEditor } from "@/components/inputs";
import { CampaignReportsModal } from "@/components/modals/CampaignReportsModal";
import ChatHeaderCard from "@/messages/components/chatHeaderCard";

import ChatDay from "./ChatDay";
import ChatMessage, { Message, MessageType } from "./ChatMessage";

const messageBoxProps: Message = {
  id: "1",
  type: MessageType.text,
  messageOwner: {
    name: "Precious",
    id: "other",
  },
  title: "",
  messageContent: {
    date: new Date("2024-01-30"), //,
    text: "Strong portfolio to be presented and defended during interview Hands-on experience creating wireframes, prototypes, storyboards, user flows, etc.ience creating wireframes, prot",
  },
};

const userBoxProps: Message = {
  id: "2",
  type: MessageType.text,
  messageOwner: {
    name: "Temidayo",
    id: "user",
  },
  title: "",
  messageContent: {
    date: new Date(), //,
    text: "Strong portfolio to be presented and defended during interview Hands-on experience creating wireframes, prototypes, storyboards, user flows, etc.ience creating wireframes, prot",
  },
};

const fileMessageBoxProps: Message = {
  id: "3",
  type: MessageType.file,
  messageOwner: {
    name: "Victory",
    id: "other",
  },
  title: "Sample PDF",
  messageContent: {
    date: new Date(), //,
    text: "Strong portfolio to be presented and defended during interview Hands-on experience creating wireframes, prototypes, storyboards, user flows, etc.ience creating wireframes, prot",
  },
};

const photoMessageBoxProps: Message = {
  id: "4",
  type: MessageType.photo,
  messageOwner: {
    name: "Tunere",
    id: "other",
  },
  title: "",
  messageContent: {
    date: new Date(), //,
    text: "sample photo",
    uri: "https://images.unsplash.com/photo-1721332155433-3a4b5446bcd9?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8",
  },
};

type Props = {
  setActiveChat: () => void;
};

export default function Chat(props: Props) {
  const chatHeaderData = {
    campaignTitle: "Campaign Title",
    brandName: "Brand Name",
    image: "/images/campaign1.png",
  };

  const sampleDate = new Date();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="">
      <div className="rounded-tr-lg border-b bg-white py-4 pb-1 minDesktop:px-6">
        <ChatHeaderCard
          data={chatHeaderData}
          setActiveChat={props.setActiveChat}
          showModal={openModal}
        />
      </div>
      <div className="chat flex max-h-[65vh] flex-col space-y-2 overflow-y-auto bg-[#f2f2f2] px-4 py-2">
        <ChatMessage {...messageBoxProps} />
        <ChatMessage {...userBoxProps} />
        <ChatDay day={sampleDate} />
        <ChatMessage {...messageBoxProps} />
        <ChatMessage {...fileMessageBoxProps} />
        <ChatMessage {...photoMessageBoxProps} />
        <ChatMessage {...userBoxProps} />
        <ChatDay day={new Date("2024-08-02")} />
        <ChatMessage {...messageBoxProps} />
        <ChatMessage {...fileMessageBoxProps} />
        <ChatDay day={new Date("2024-07-29")} />
        <ChatMessage {...photoMessageBoxProps} />
      </div>

      <div className="w-full rounded-br-xl bg-white px-5 py-3 shadow-lg">
        <RichTextEditor />

        <CampaignReportsModal isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </div>
  );
}
