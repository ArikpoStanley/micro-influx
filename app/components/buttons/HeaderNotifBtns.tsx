import {
  messageNotificationIcon,
  notificationIcon,
  plusIcon,
} from "@/helpers/svgs";
import NotificationHeader from "../headers/Notification";

export default function HeaderNotifBtns() {
  return (
    <div>
      <div className="hidden gap-6 minDesktop:flex">
        <button>{messageNotificationIcon()}</button>
        <button>{notificationIcon()}</button>
      </div>

      <div>
        <NotificationHeader />
      </div>

      {/* Mobile */}
      <div className="flex items-center gap-4 minDesktop:hidden">
        <button>{plusIcon()}</button>
        <button>{notificationIcon()}</button>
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
