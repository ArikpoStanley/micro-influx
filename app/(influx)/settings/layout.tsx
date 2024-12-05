"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

import { FaArrowLeft, FaChevronRight } from "react-icons/fa";

import EditProfileSideInfo from "@/components/EditProfile";
import { Button } from "@/components/buttons";
import { hamburgerMenu } from "@/helpers/svgs";
import useScreenSize from "@/hooks/useScreenSize";

import AccountSettings from "./_components/AccountSettings";
import DataPrivacy from "./_components/DataPrivacy";
import DeactivateDeleteAccount from "./_components/DeactivateDeleteAccount";
import LanguageReligion from "./_components/LanguageRegion";
import Notifications from "./_components/Notifications";
import SecuritySettings from "./_components/SecuritySettings";
import SupportHelp from "./_components/SupportHelp";

type SettingOptionType = {
  title: string;
  description: string;
  icon: string;
  slug: string;
  component: React.ComponentType;
};

export const settingOptions: SettingOptionType[] = [
  {
    title: "Account Settings",
    description:
      "Mattis adipiscing nec vitae mattis lectus id aenean faucibus. Feugiat augue cons",
    icon: "/svgs/account-settings.svg",
    slug: "account",
    component: AccountSettings,
  },
  {
    title: "Notification Settings",
    description:
      "Lectus pharetra erat arcu massa eget in enim dignissim. Vehicula sollicitudin ut done",
    icon: "/svgs/notification-settings.svg",
    slug: "notifications",
    component: Notifications,
  },
  {
    title: "Security Settings",
    description:
      "Aliquet neque sed ultricies volutpat lobortis vitae sed nisi. At convallis nulla nullam t",
    icon: "/svgs/security-settings.svg",
    slug: "security",
    component: SecuritySettings,
  },
  {
    title: "Language & Region",
    description:
      "Nunc imperdiet sit feugiat luctus blandit. Mattis et sem ut ridiculus porttitor.",
    icon: "/svgs/language-region-settings.svg",
    slug: "language-region",
    component: LanguageReligion,
  },
  {
    title: "Data & Privacy",
    description:
      "Eu odio pulvinar nunc urna erat non aliquet gravida cras. Metus ligula mattis a",
    icon: "/svgs/data-privacy.svg",
    slug: "data-privacy",
    component: DataPrivacy,
  },
  {
    title: "Support & Help",
    description:
      "Lobortis morbi nibh aliquam sagittis mi. Consequat volutpat turpis augue ",
    icon: "/svgs/contact-support.svg",
    slug: "support-help",
    component: SupportHelp,
  },
  {
    title: "Deactivate or Delete Account",
    description:
      "If you want take a brake from Miro-Influx, you can deactivate your account. If you want to permanently delete your Miro-Influx account let us know.",
    icon: "",
    slug: "deactivate-delete-account",
    component: DeactivateDeleteAccount,
  },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { width } = useScreenSize();

  const isSmallDevice = width < 1280;
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const currentSection = pathname.split("/").pop() || "";
    setActiveSection(currentSection);

    if (!isSmallDevice && currentSection === "deactivate-delete-account") {
      router.replace("/settings/security");
    }

    if (currentSection === "settings" && !isSmallDevice) {
      router.replace("/settings/account");
    }
  }, [pathname, isSmallDevice, router]);

  const handleSettingClick = (slug: string) => {
    router.push(`/settings/${slug}`, { scroll: false });
  };

  const handleBackClick = () => {
    router.push("/settings");
  };

  const currentSettingTitle = settingOptions.find(
    (option) => option.slug === activeSection
  )?.title;

  const renderSettingOption = (
    option: SettingOptionType,
    isActive: boolean = false
  ) => (
    <div
      key={option.slug}
      className={`flex h-[7.25rem] w-full cursor-pointer items-start gap-[0.5713rem] py-4 xl:p-4 ${
        isActive ? "rounded-lg bg-white shadow-md" : ""
      } ${option.title === "Deactivate or Delete Account" ? "pl-2" : "border-b border-b-[#B9B9B9] xl:border-none"}`}
      onClick={() => handleSettingClick(option.slug)}
    >
      <div
        className={`relative mt-1 flex h-[1.5rem] w-[1.5rem] ${isActive ? "text-blueDarker" : "text-blueDarker xl:text-whiteDark"} w-[1.3037rem] justify-center ${option.slug === "deactivate-delete-account" ? "hidden" : "block"}`}
      >
        <Image src={option.icon} alt="" fill className="text-inherit" />
      </div>
      <div className="w-full">
        <div className="flex items-center justify-between">
          <h2
            className={`text-[1.25rem] font-medium ${isActive ? "text-blueDarker" : "text-blueDarker xl:text-whiteDark"} ${
              option.title === "Deactivate or Delete Account"
                ? "text-error"
                : ""
            }`}
          >
            {option.title}
          </h2>
          <FaChevronRight className="text-blueDarker" />
        </div>
        <p
          className={`mt-2 ${option.title === "Deactivate or Delete Account" ? "hidden" : ""}`}
        >
          {option.description}
        </p>
      </div>
    </div>
  );

  const renderDesktopSidebar = () => (
    <div className="hidden max-w-[26.75rem] xl:block">
      <h1 className="mb-6 text-[1.25rem] font-medium text-blueDarker">
        Settings
      </h1>

      <div className="mb-6 flex w-full flex-col items-center justify-center gap-6 rounded-2xl bg-[#E7F5FF] p-6">
        <EditProfileSideInfo size={95} percent={75} />
        <Button className="w-max-[23.75rem] rounded-md bg-primary text-center font-medium text-white">
          Complete my Profile
        </Button>
      </div>

      {settingOptions
        .filter((setting) => setting.slug !== "deactivate-delete-account")
        .map((option) =>
          renderSettingOption(option, pathname.includes(option.slug))
        )}
    </div>
  );

  const renderMobileSettingsList = () => (
    <div className="w-full px-4 xl:hidden">
      <div className="flex w-full items-center justify-between">
        <div className="relative mr-auto flex h-[2rem] w-[2rem]">
          <Image src="/images/think.png" alt="" fill />
        </div>
        <div className="text-[1.25rem] font-medium text-blueDarker">
          Settings
        </div>
        <button className="ml-auto flex w-min items-center justify-end minDesktop:hidden">
          {hamburgerMenu()}{" "}
        </button>
      </div>
      <div className="rounded-md !bg-white md:!bg-transparent">
        <div className="my-6 flex w-full flex-col items-center justify-center gap-6 rounded-2xl bg-[#E7F5FF] p-4 md:p-6">
          <EditProfileSideInfo size={67} percent={75} />
          <Button className="w-max-[23.75rem] rounded-md bg-primary text-center text-[0.875rem] font-medium text-white">
            Complete my Profile
          </Button>
        </div>
        {settingOptions.map((option) => renderSettingOption(option))}
      </div>
    </div>
  );

  // Mobile detail view with back button
  const renderMobileDetailView = () => (
    <div className="block h-max w-full xl:hidden">
      <div className="flex w-full items-center justify-between px-2 md:pb-4">
        <button
          onClick={handleBackClick}
          className="mr-auto flex cursor-pointer items-center justify-start gap-2"
        >
          <FaArrowLeft />
        </button>
        <div className="text-[20px] font-medium text-blueDarker">
          {currentSettingTitle}
        </div>

        <button className="ml-auto flex w-min items-center justify-end minDesktop:hidden">
          {hamburgerMenu()}{" "}
        </button>
      </div>
      <div className="rounded-md !bg-white">{children}</div>
    </div>
  );

  return (
    <div className="flex w-full gap-6 pb-6">
      {/* Desktop Sidebar */}
      {renderDesktopSidebar()}

      {/* Mobile View */}
      {isSmallDevice && (
        <>
          {/* Mobile Settings List (when no section selected) */}
          {activeSection === "settings" && renderMobileSettingsList()}

          {/* Mobile Detail View (when a section is selected) */}
          {activeSection !== "settings" && renderMobileDetailView()}
        </>
      )}

      {/* Desktop Detail View */}
      {!isSmallDevice && (
        <div className="mt-6 h-max w-full rounded-lg bg-white pb-6 shadow-lg">
          {children}
        </div>
      )}
    </div>
  );
}
