"use client";
import {
  messageNotificationIcon,
  notificationIcon,
  plusIcon,
} from "@/helpers/svgs";
import { useState } from "react";
import NotificationHeader from "../headers/Notification";

export default function HeaderNotifBtns() {
 const [showNotificationCard, setShowNotificationCard] = useState(false);
  const handleShowNotification: () => void = () => {
    setShowNotificationCard(!showNotificationCard);
  };

  return (
    <div>
      <div className="hidden gap-6 minDesktop:flex">
        <button>{messageNotificationIcon()}</button>
        <button onClick={handleShowNotification}>{notificationIcon()}</button>
      </div>
      {showNotificationCard && (
  <div 
    className="absolute flex items-center left-0 top-6 md:top-20 lg:top-20 justify-center md:justify-end md:right-2 z-40"
  >
    <NotificationHeader close={handleShowNotification} />
  </div>
)}

      {/* Mobile */}
      <div className="flex items-center gap-4 minDesktop:hidden">
        <button>{plusIcon()}</button>
        <button onClick={handleShowNotification}>{notificationIcon()}</button>
      </div>
    </div>
  );
}

export function HeaderNotifBtnsMobile() {
  const [showNotificationCard, setShowNotificationCard] = useState(false);
  const handleShowNotification: () => void = () => {
    setShowNotificationCard(!showNotificationCard);
  };
  return (

    <>
   {showNotificationCard && (
  <div className="absolute flex items-center left-0 top-6 md:top-20 lg:top-20 justify-center md:justify-end md:right-2 z-40">
    <NotificationHeader close={handleShowNotification} />
  </div>
)}

      <div className="flex items-center gap-4">
      <button onClick={handleShowNotification}>{notificationIcon()}</button>
    </div>
    </>
  
  );
}
