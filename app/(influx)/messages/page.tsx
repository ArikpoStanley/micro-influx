"use client";
import React, { useState } from "react";

import ChatList from "../../messages/components/ChatList";
import Chat from "../../messages/components/Chat";
import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";

const Page = () => {
  const [activeChat, setActiveChat] = useState(null);
  return (
    <>
      <header className='hidden minDesktop:flex justify-between'>
        <h3 className='text-primary text-[31px] font-medium page-header'>Chats</h3>
        <HeaderNotifBtns />
      </header>

      {/* Mobile Header */}
      <header className='pr-1'>
        <div className='minDesktop:hidden flex justify-between'>
          <div className='rounded-md bg-[url("/images/think.png")] bg-cover h-8 w-8'></div>
          <h3 className='text-primary font-medium'>Chats</h3>
          <HeaderNotifBtns />
        </div>
      </header>

      <div className="minDesktop:grid grid-cols-3 w-full shadow-lg rounded-xl h-full">
        <div className={`col-span-1 ${activeChat ? 'hidden minDesktop:block' : 'block'}`}>
          <ChatList {...{ activeChat, setActiveChat }} />
        </div>
        {!activeChat ?
          <div className="hidden minDesktop:block font-medium bg-blueLight px-10 py-2 text-primary h-fit m-auto w-fit col-span-2 rounded-[20px]">
            Select a chat to start messaging
          </div>
          :
          <div className={`col-span-2 bg-transparent h-full ${activeChat ? 'block' : 'hidden minDesktop:block'}`}>
            <Chat {...{ setActiveChat }} />
          </div>}
      </div>
    </>
  );
};

export default Page;
