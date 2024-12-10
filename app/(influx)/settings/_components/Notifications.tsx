"use client";

import { useState } from "react";

import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const notifications = [
  {
    title: "Campaign Updates",
    description:
      "Receive push notifications when there are updates or changes to your ongoing or upcoming campaigns.",
  },
  {
    title: "New Campaign Opportunities",
    description:
      "Get push notifications when new campaign opportunities that match your profile become available.",
  },
  {
    title: "Application Status",
    description:
      "Receive push notifications about the status of your campaign applications (e.g., approval, rejection).",
  },
  {
    title: "Content Submission Status",
    description:
      "Get push notifications on the status of your submitted content, including approvals and feedback.",
  },
  {
    title: "Payment Notifications",
    description:
      "Receive push notifications regarding payment transactions, including funds deposited to escrow and payments released.",
  },
  {
    title: "New Messages in Campaign Chat",
    description:
      "Get push notifications when there are new messages or updates in the campaign-specific chat room.",
  },
  {
    title: "Platform Updates and Announcements",
    description:
      "Stay informed about new features, updates, and important announcements related to the platform.",
  },
  {
    title: "Security Alerts",
    description:
      "Receive push notifications for any security-related activities, such as login attempts or account changes.",
  },
  {
    title: "Feedback and Ratings",
    description:
      "Get push notifications when Influencers provide feedback or ratings for your collaboration in completed campaigns.",
  },
  {
    title: "General Platform News",
    description:
      "Stay updated on general news and developments related to the platform.",
  },
];

const Notifications = () => {
  const [isEmailNotificationsOpen, setIsEmailNotificationsOpen] =
    useState(false);
  const [isInAppNotificationsOpen, setIsInAppNotificationsOpen] =
    useState(false);

  const toggleEmailNotifications = () => {
    setIsEmailNotificationsOpen(!isEmailNotificationsOpen);
  };

  const toggleInAppNotifications = () => {
    setIsInAppNotificationsOpen(!isInAppNotificationsOpen);
  };

  return (
    <div>
      {/* Email Notifications Section */}
      <div className="w-full border-b">
        <div className="px-6">
          {" "}
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={toggleEmailNotifications}
          >
            <h2 className="pb-6 pt-4 text-[1.25rem] font-medium leading-[2rem] text-blueDarker">
              Email Notification
            </h2>
            {isEmailNotificationsOpen ? (
              <FaChevronDown className="transform text-blueDarker transition-transform" />
            ) : (
              <FaChevronUp className="transform text-blueDarker transition-transform" />
            )}
          </div>
          <div
            className={`origin-top transform transition-all duration-300 ease-in-out ${
              isEmailNotificationsOpen
                ? "h-auto scale-y-100 opacity-100"
                : "max-h-0 scale-y-0 overflow-hidden opacity-0"
            }`}
          >
            {notifications.map((notification, index) => (
              <div
                key={index}
                className="mb-4 flex items-center justify-between"
              >
                <div className="max-w-[22.5rem]">
                  <h2 className="text-base font-medium leading-[1.6rem] text-blueDarker md:text-xl md:leading-[2rem]">
                    {notification.title}
                  </h2>
                  <p className="text-sm font-normal leading-[1.6rem] text-[#181818] md:text-base">
                    {notification.description}
                  </p>
                </div>
                <div className="ml-[1.625rem] flex items-center">
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input type="checkbox" className="peer sr-only" />
                    <div className="h-6 w-12 rounded-full bg-blue-100 transition-colors peer-checked:bg-blue-900"></div>
                    <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-blue-900 transition-transform peer-checked:translate-x-6"></div>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* In-App Notifications Section */}
      <div className="w-full border-b">
        <div className="px-6">
          {" "}
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={toggleInAppNotifications}
          >
            <h2 className="pb-6 pt-4 text-lg font-medium leading-[2rem] text-blueDarker">
              In-app Notification
            </h2>
            {isEmailNotificationsOpen ? (
              <FaChevronDown className="transform text-blueDarker transition-transform" />
            ) : (
              <FaChevronUp className="transform text-blueDarker transition-transform" />
            )}
          </div>
          <div
            className={`origin-top transform transition-all duration-300 ease-in-out ${
              isInAppNotificationsOpen
                ? "h-auto scale-y-100 opacity-100"
                : "max-h-0 scale-y-0 overflow-hidden opacity-0"
            }`}
          >
            {notifications.map((notification, index) => (
              <div
                key={index}
                className="mb-4 flex items-center justify-between"
              >
                <div className="max-w-[22.5rem]">
                  <h2 className="text-base font-medium leading-[1.6rem] text-blueDarker md:text-xl md:leading-[2rem]">
                    {notification.title}
                  </h2>
                  <p className="text-sm font-normal leading-[1.6rem] text-[#181818] md:text-base">
                    {notification.description}
                  </p>
                </div>
                <div className="ml-[1.625rem] flex items-center">
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input type="checkbox" className="peer sr-only" />
                    <div className="h-6 w-12 rounded-full bg-blue-100 transition-colors peer-checked:bg-blue-900"></div>
                    <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-blue-900 transition-transform peer-checked:translate-x-6"></div>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
