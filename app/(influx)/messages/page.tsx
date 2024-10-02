"use client";

import React, { useState } from "react";

import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";

import Chat from "../../messages/components/Chat";
import ChatList from "../../messages/components/ChatList";

const Page = () => {
  const [activeChat, setActiveChat] = useState(null);
  return (
    <>
      <header className="hidden justify-between minDesktop:flex">
        <h3 className="page-header text-[31px] font-medium text-primary">
          Chats
        </h3>
        <HeaderNotifBtns />
      </header>

      {/* Mobile Header */}
      <header className="pr-1">
        <div className="flex justify-between minDesktop:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <h3 className="font-medium text-primary">Chats</h3>
          <HeaderNotifBtns />
        </div>
      </header>

      <div className="h-full w-full grid-cols-3 rounded-xl shadow-lg minDesktop:grid">
        <div
          className={`col-span-1 ${activeChat ? "hidden minDesktop:block" : "block"}`}
        >
          <ChatList {...{ activeChat, setActiveChat }} />
        </div>
        {!activeChat ? (
          <div className="col-span-2 m-auto hidden h-fit w-fit rounded-[20px] bg-blueLight px-10 py-2 font-medium text-primary minDesktop:block">
            Select a chat to start messaging
          </div>
        ) : (
          <div
            className={`col-span-2 h-full bg-transparent ${activeChat ? "block" : "hidden minDesktop:block"}`}
          >
            <Chat setActiveChat={() => setActiveChat} />
          </div>
        )}
      </div>
    </>
  );
};

export default Page;
