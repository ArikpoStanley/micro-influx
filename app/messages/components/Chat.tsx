import React, { useState } from "react";
import ChatHeaderCard from "@/messages/components/chatHeaderCard";
import "react-chat-elements/dist/main.css";
import { MessageBox } from "react-chat-elements";
import ChatDay from "./ChatDay";
import { RichTextEditor, PasswordField } from "@/components/inputs";
import ChatMessage, { Message, MessageType } from "./ChatMessage";
import { Button } from "@/components/Button";
import { CampaignReportsModal } from "@/components/modals/CampaignReportsModal";



const messageBoxProps: Message = {
  id: "1",
  type: MessageType.text,
  messageOwner: {
    name: "Precious",
    id: "other",
  },
  messageContent: {
    date: (new Date('2024-01-30')), //,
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
  messageContent: {
    date: (new Date()), //,
    text: "Strong portfolio to be presented and defended during interview Hands-on experience creating wireframes, prototypes, storyboards, user flows, etc.ience creating wireframes, prot",
  }
};


const fileMessageBoxProps: Message = {
  id: "3",
  type: MessageType.file,
  messageOwner: {
    name: "Victory",
    id: "other",
  },
  messageContent: {
    date: (new Date()), //,
    text: "Strong portfolio to be presented and defended during interview Hands-on experience creating wireframes, prototypes, storyboards, user flows, etc.ience creating wireframes, prot",
  }

};

const photoMessageBoxProps: Message = {
  id: "4",
  type: MessageType.photo,
  messageOwner: {
    name: "Tunere",
    id: "other",
  },
  messageContent: {
    date: (new Date()), //,
    text: "sample photo",
    uri: "https://images.unsplash.com/photo-1721332155433-3a4b5446bcd9?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8",
  }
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




  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="">
      <div className="pb-1 border-b bg-white rounded-tr-lg py-4 minDesktop:px-6">
        <ChatHeaderCard data={chatHeaderData} setActiveChat={props.setActiveChat} showModal={openModal} />
      </div>
      <div className="flex flex-col space-y-2 px-4 py-2 max-h-[65vh] overflow-y-auto chat bg-[#f2f2f2]">
        <ChatMessage {...messageBoxProps} />
        <ChatMessage {...userBoxProps} />
        <ChatDay day={sampleDate} />
        <ChatMessage {...messageBoxProps} />
        <ChatMessage {...fileMessageBoxProps} />
        <ChatMessage {...photoMessageBoxProps} />
        <ChatMessage {...userBoxProps} />
        <ChatDay day={new Date('2024-08-02')} />
        <ChatMessage {...messageBoxProps} />
        <ChatMessage {...fileMessageBoxProps} />
        <ChatDay day={new Date('2024-07-29')} />
        <ChatMessage {...photoMessageBoxProps} />
      </div>
     
     



      <div className="w-full px-5 py-3 shadow-lg rounded-br-xl bg-white">
        <RichTextEditor />


        <CampaignReportsModal isOpen={isModalOpen} onClose={closeModal} />
    

        
      </div>
    </div>
  );
}



