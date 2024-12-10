"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

import { FaArrowLeft, FaChevronRight } from "react-icons/fa";

import EditProfileSideInfo from "@/components/EditProfile";
import HamburgerTrigger from "@/components/HamburgerTrigger";
import { Button } from "@/components/buttons";
import useScreenSize from "@/hooks/useScreenSize";

type SettingOptionType = {
  title: string;
  description: string;
  icon: string;
  slug: string;
  component: React.ComponentType<any> | ReturnType<typeof dynamic>;
};

export const settingOptions: SettingOptionType[] = [
  {
    title: "Account Settings",
    description:
      "Mattis adipiscing nec vitae mattis lectus id aenean faucibus. Feugiat augue cons",
    icon: "/svgs/account-settings",
    slug: "account",
    component: dynamic(() => import("./_components/AccountSettings"), {
      ssr: false,
    }),
  },
  {
    title: "Notification Settings",
    description:
      "Lectus pharetra erat arcu massa eget in enim dignissim. Vehicula sollicitudin ut done",
    icon: "/svgs/notification-settings",
    slug: "notifications",
    component: dynamic(() => import("./_components/Notifications"), {
      ssr: false,
    }),
  },
  {
    title: "Security Settings",
    description:
      "Aliquet neque sed ultricies volutpat lobortis vitae sed nisi. At convallis nulla nullam t",
    icon: "/svgs/security-settings",
    slug: "security",
    component: dynamic(() => import("./_components/SecuritySettings"), {
      ssr: false,
    }),
  },
  {
    title: "Language & Region",
    description:
      "Nunc imperdiet sit feugiat luctus blandit. Mattis et sem ut ridiculus porttitor.",
    icon: "/svgs/language-region-settings",
    slug: "language-region",
    component: dynamic(() => import("./_components/LanguageRegion"), {
      ssr: false,
    }),
  },
  {
    title: "Data & Privacy",
    description:
      "Eu odio pulvinar nunc urna erat non aliquet gravida cras. Metus ligula mattis a",
    icon: "/svgs/data-privacy",
    slug: "data-privacy",
    component: dynamic(() => import("./_components/DataPrivacy"), {
      ssr: false,
    }),
  },
  {
    title: "Support & Help",
    description:
      "Lobortis morbi nibh aliquam sagittis mi. Consequat volutpat turpis augue ",
    icon: "/svgs/contact-support",
    slug: "support-help",
    component: dynamic(() => import("./_components/SupportHelp"), {
      ssr: false,
    }),
  },
  {
    title: "Deactivate or Delete Account",
    description:
      "If you want take a brake from Miro-Influx, you can deactivate your account. If you want to permanently delete your Miro-Influx account let us know.",
    icon: "",
    slug: "deactivate-delete-account",
    component: dynamic(() => import("./_components/DeactivateDeleteAccount"), {
      ssr: false,
    }),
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
    router.push(`/settings/${slug}`, { scroll: true });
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
  ) => {
    const getIconPath = () => {
      if (isSmallDevice && width !== 0) {
        return `${option.icon}.svg`;
      }
      if (isActive) {
        return `${option.icon}.svg`;
      }

      return `${option.icon}-light.svg`;
    };

    function renderRightIcons(
      isActive: boolean,
      isSmallDevice: boolean,
      width: number
    ) {
      if (isSmallDevice || (isActive && width !== 0)) {
        return <FaChevronRight />;
      }
      if (!isActive && !isSmallDevice) {
        return (
          <Image src="/svgs/right-angle.svg" alt="" width={24} height={24} />
        );
      }
      return null;
    }

    return (
      <div
        key={option.slug}
        className={`flex h-[content] w-full cursor-pointer items-center gap-[0.5713rem] py-4 xl:p-4 ${
          isActive ? "rounded-lg bg-white shadow-md" : ""
        } ${option.title === "Deactivate or Delete Account" ? "pl-2" : "border-b border-b-[#B9B9B9] xl:border-none"}`}
        onClick={() => handleSettingClick(option.slug)}
      >
        <div className="flex h-full w-full gap-[0.5713rem] sm:pt-2 xl:pt-0">
          <div className="flex h-full items-start pt-[2px]">
            <Image
              src={getIconPath()}
              alt=""
              width={24}
              height={24}
              className={`relative flex h-[1.5rem] w-[1.5rem] ${option.slug === "deactivate-delete-account" ? "hidden" : "block"} `}
            />
          </div>
          <div className="h-full w-full">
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

              <div>{renderRightIcons(isActive, isSmallDevice, width)}</div>
            </div>
            <p
              className={`mt-2 ${option.title === "Deactivate or Delete Account" ? "hidden" : ""}`}
            >
              {option.description}
            </p>
          </div>
        </div>
      </div>
    );
  };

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
        <div className="ml-auto flex w-min items-center justify-end minDesktop:hidden">
          <HamburgerTrigger />
        </div>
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
        <div className="text-[1.25rem] font-medium text-blueDarker">
          {currentSettingTitle}
        </div>

        <div className="ml-auto flex w-min items-center justify-end minDesktop:hidden">
          <HamburgerTrigger />
        </div>
      </div>
      <div className="rounded-md !bg-white">{children}</div>
    </div>
  );

  return (
    <div className="min-h-screen">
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
    </div>
  );
}
