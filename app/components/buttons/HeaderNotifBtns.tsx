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
        <div className="absolute left-0 md:left-auto md:right-2 z-40 md:mt-5">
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
  return (
    <div className="flex items-center gap-4">
      <button>{plusIcon()}</button>
      <button>{notificationIcon()}</button>
    </div>
  );
}
