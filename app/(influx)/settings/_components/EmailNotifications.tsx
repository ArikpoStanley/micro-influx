"use client";

const notifications = [
  {
    title: "Campaign Updates",
    description:
      "Receive emails when there are updates or changes to your ongoing or upcoming campaigns.",
  },
  {
    title: "New Campaign Opportunities",
    description:
      "Get notified via email when new campaign opportunities that match your profile become available.",
  },
  {
    title: "Application Status",
    description:
      "Receive notifications about the status of your campaign applications (e.g., approval, rejection).",
  },
  {
    title: "Content Submission Status",
    description:
      "Get updates on the status of your submitted content, including approvals and feedback.",
  },
  {
    title: "Payment Notifications",
    description:
      "Receive emails regarding payment transactions, including funds deposited to escrow and payments released.",
  },
  {
    title: "New Messages in Campaign Chat",
    description:
      "Get notified when there are new messages or updates in the campaign-specific chat room.",
  },
  {
    title: "Platform Updates and Announcements",
    description:
      "Stay informed about new features, updates, and important announcements related to the platform.",
  },
  {
    title: "Security Alerts",
    description:
      "Receive email alerts for any security-related activities, such as login attempts or account changes.",
  },
  {
    title: "Feedback and Ratings",
    description:
      "Get notified when Influencers provide feedback or ratings for your collaboration in completed campaigns.",
  },
  {
    title: "General Platform News",
    description:
      "Stay updated on general news and developments related to the platform.",
  },
];

const EmailNotifications = () => {
  // function onChange(index: number, checked: boolean) {
  //   console.log(
  //     `Notification ${notifications[index].title} is now ${checked ? "enabled" : "disabled"}`
  //   );
  // }

  return (
    <div>
      {notifications.map((notification, index) => (
        <div key={index} className="mb-4 flex items-center justify-between">
          <div className="max-w-[22.5rem]">
            <h2 className="sfPro-display lead text-xl font-medium leading-[2rem] text-blueDarker">
              {notification.title}
            </h2>
            <p className="text-base font-normal leading-[1.6rem] text-[#181818]">
              {notification.description}
            </p>
          </div>
          <div>
            {/* <Switch
              defaultChecked={false}
              onChange={(checked) => onChange(index, checked)}
            /> */}
            <div className="flex items-center">
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" className="peer sr-only" />
                <div className="h-6 w-12 rounded-full bg-blue-100 transition-colors peer-checked:bg-blue-900"></div>
                <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-blue-900 transition-transform peer-checked:translate-x-6"></div>
              </label>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmailNotifications;
