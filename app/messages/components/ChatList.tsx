import React from "react";

import { ChatList } from "react-chat-elements";
import "react-chat-elements/dist/main.css";

import { chats } from "@/data/dummyDatas";
import { chatMessageIcon, pinIcon, searchIcon } from "@/helpers/svgs";

import ConversationCard from "./ConversationCard";

type Props = {
  activeChat: any;
  setActiveChat: any;
};

export default function ChatListComponent(props: Props) {
  const chatListData = chats.map((chat, index) => ({
    id: index + 1,
    avatar: chat.image,
    alt: `${chat.campaignTitle.toLowerCase().split(" ").join("_")}_avatar`,
    title: chat.campaignTitle,
    subtitle: chat.messages[chat.messages.length - 1].message,
    date: new Date(),
    unread: 2,
  }));

  const pinnedChatList = chats
    .filter((chat) => chat.pinned)
    .map((chat, index) => ({
      id: index + 1,
      avatar: chat.image,
      alt: `${chat.campaignTitle.toLowerCase().split(" ").join("_")}_avatar`,
      title: chat.campaignTitle,
      subtitle: chat.messages[chat.messages.length - 1].message,
      date: new Date(),
      unread: 2,
    }));

  return (
    <div className="h-full rounded-bl-lg rounded-tl-lg border-r border-lightGrey bg-white">
      <div className="relative items-center px-4 py-5 minDesktop:border-b">
        <div className="relative w-full rounded-lg">
          <div className="absolute left-4 top-[55%] z-50 translate-y-[-58%] text-primary">
            {searchIcon()}
          </div>
          <input
            type="search"
            placeholder="Search..."
            className="relative w-full rounded-md bg-lightBlue py-2 pl-10 pr-3 placeholder:text-primary"
          />
        </div>
      </div>
      <div className="chat max-h-[70vh] overflow-y-auto">
        <div className="flex items-center gap-2 px-4 pt-4 text-primary">
          <div>{pinIcon()}</div>
          <p className="text-[12px]">Pinned</p>
        </div>
        <ChatList
          className="chat-list"
          id={1}
          lazyLoadingImage=""
          dataSource={pinnedChatList}
          onClick={(chat) => props.setActiveChat(chat)}
        />

        <div className="mt-6 flex items-center gap-2 px-4 pb-1 text-primary">
          <div>{chatMessageIcon()}</div>
          <p className="text-[12px]">All Messages</p>
        </div>
        <ChatList
          className="chat-list"
          id={1}
          lazyLoadingImage=""
          dataSource={chatListData}
          onClick={(chat) => props.setActiveChat(chat)}
        />
      </div>
    </div>
  );
}
