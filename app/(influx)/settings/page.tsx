"use client";

import Image from "next/image";
import { useState } from "react";

import { FaChevronRight } from "react-icons/fa";
import { MdManageAccounts } from "react-icons/md";

import { Heading } from "@/components/texts";

import EmailNotifications from "./_components/EmailNotifications";

function Page() {
  const [leftOpenIndex, setLeftOpenIndex] = useState<number | null>(null);
  const [rightOpenIndex, setRightOpenIndex] = useState<number | null>(null);

  const toggleLeftDropdown = (index: number | null) => {
    setLeftOpenIndex(leftOpenIndex === index ? null : index);
  };

  const toggleRightDropdown = (index: number | null) => {
    setRightOpenIndex(rightOpenIndex === index ? null : index);
  };

  return (
    <section className="flex gap-12">
      <aside className="md:w-2/5">
        <Heading className="text-[18px]">Settings</Heading>
        <div>
          {Array(6)
            .fill(0)
            .map((_, idx) => {
              const isOpen = leftOpenIndex === idx;
              return (
                <div
                  key={idx}
                  className="flex flex-col border-b border-greyLight p-4"
                >
                  <div
                    className="flex cursor-pointer items-center justify-between"
                    onClick={() => toggleLeftDropdown(idx)}
                  >
                    <div className="flex items-center">
                      <MdManageAccounts className="mr-2 h-6 w-6 text-blueDarker" />
                      <Heading className="text-[20px] font-medium text-blueDarker">
                        Account Settings
                      </Heading>
                    </div>
                    <FaChevronRight
                      className={`transform text-blueDarker transition-transform ${isOpen ? "rotate-90" : "rotate-0"}`}
                    />
                  </div>
                  <div
                    style={{
                      maxHeight: isOpen ? "100px" : "0",
                      overflow: "hidden",
                      transition: "max-height 0.3s ease, opacity 0.3s ease",
                    }}
                  >
                    <p className="mt-2 text-base font-normal text-whiteDarker">
                      Mattis adipiscing nec vitae mattis lectus id aenean
                      faucibus. Feugiat augue consequat dolor phasellus ut
                      convallis egestas massa.
                    </p>
                  </div>
                </div>
              );
            })}
        </div>
      </aside>

      <aside className="hidden bg-white shadow-lg md:block md:w-3/5">
        <div className="border-b border-whiteDark px-6 py-4">
          <Heading className="text-lg font-medium">Account Settings</Heading>
          <p className="text-base font-normal text-whiteDarker">
            New Message: Message Content...New Message: Message
          </p>
        </div>

        <div className="flex flex-col gap-4 border-b border-whiteDark px-6 py-4">
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={() => toggleRightDropdown(0)}
          >
            <div className="flex gap-2">
              <Image
                src="/images/olivia.png"
                alt="Auth image"
                width={48}
                height={48}
                className="h-12 w-12 object-cover"
              />
              <div>
                <Heading className="text-xl">Olivia Jacobs</Heading>
                <p className="text-base font-normal text-whiteDarker">
                  Lifestyle Influencer
                </p>
              </div>
            </div>
            <FaChevronRight
              className={`transform text-blueDarker transition-transform ${rightOpenIndex === 0 ? "rotate-90" : "rotate-0"}`}
            />
          </div>
          <div
            style={{
              maxHeight: rightOpenIndex === 0 ? "100px" : "0",
              overflow: "hidden",
              transition: "max-height 0.3s ease, opacity 0.3s ease",
            }}
          >
            <p className="mt-2 text-base font-normal text-whiteDarker">
              Detailed information about Olivia Jacobs.
            </p>
          </div>

          <div className="py-4">
            <Heading className="text-lg font-medium">
              Notification Settings
            </Heading>
            <p className="text-base font-normal text-whiteDark">
              New Message: Message Content...New Message: Message
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-b border-whiteDark px-6 py-4">
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={() => toggleRightDropdown(1)}
          >
            <Heading className="text-lg font-medium">
              Email Notification
            </Heading>
            <FaChevronRight
              className={`transform text-blueDarker transition-transform ${rightOpenIndex === 1 ? "rotate-90" : "rotate-0"}`}
            />
          </div>

          <div
            style={{
              maxHeight: rightOpenIndex === 1 ? "1124px" : "0",
              overflow: "hidden",
              transition: "max-height 0.3s ease, opacity 0.3s ease",
            }}
          >
            <EmailNotifications />
            {/* <p className="text-base font-normal text-whiteDark">
              Email notification preferences content goes here.
            </p> */}
          </div>

          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={() => toggleRightDropdown(2)}
          >
            <Heading className="text-lg font-medium">
              In-App Notification
            </Heading>
            <div className="flex items-center">
              <div className="flex items-center gap-3">
                <p className="text-base font-normal text-whiteDark">English</p>
                <FaChevronRight
                  className={`transform text-blueDarker transition-transform ${rightOpenIndex === 2 ? "rotate-90" : "rotate-0"}`}
                />
              </div>
            </div>
          </div>
          <div
            style={{
              maxHeight: rightOpenIndex === 2 ? "100px" : "0",
              overflow: "hidden",
              transition: "max-height 0.3s ease, opacity 0.3s ease",
            }}
          >
            <p className="text-base font-normal text-whiteDark">
              other content goes in here
            </p>
          </div>

          <div className="py-4">
            <Heading className="text-lg font-medium">Language & Region</Heading>
            <p className="text-base font-normal text-whiteDarker">
              New Message: Message Content...New Message: Message
            </p>
          </div>
        </div>

        {/* Language Preference Section */}
        <div className="flex flex-col gap-4 border-whiteDark px-6 py-4">
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={() => toggleRightDropdown(4)}
          >
            <Heading className="text-lg font-medium">
              Language Preference
            </Heading>

            <div className="flex items-center gap-3">
              <p className="text-base font-normal text-whiteDark">English</p>
              <FaChevronRight
                className={`transform text-blueDarker transition-transform ${rightOpenIndex === 4 ? "rotate-90" : "rotate-0"}`}
              />
            </div>
          </div>
          <div
            style={{
              maxHeight: rightOpenIndex === 4 ? "100px" : "0",
              overflow: "hidden",
              transition: "max-height 0.3s ease, opacity 0.3s ease",
            }}
          >
            <p className="text-base font-normal text-whiteDark">
              other content goes in here
            </p>
          </div>
        </div>
        {/* Timezone Section */}
        <div className="flex flex-col gap-4 border-whiteDark px-6">
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={() => toggleRightDropdown(3)}
          >
            <Heading className="text-lg font-medium">Timezone</Heading>
            <div className="flex items-center gap-3">
              <p className="text-base font-normal text-whiteDark">UTC+1</p>
              <FaChevronRight
                className={`transform text-blueDarker transition-transform ${rightOpenIndex === 3 ? "rotate-90" : "rotate-0"}`}
              />
            </div>
          </div>
          <div
            style={{
              maxHeight: rightOpenIndex === 3 ? "100px" : "0",
              overflow: "hidden",
              transition: "max-height 0.3s ease, opacity 0.3s ease",
            }}
          >
            <p className="text-base font-normal text-whiteDark">
              other content goes in here
            </p>
          </div>
        </div>

        {/* Currency Section */}
        <div className="flex flex-col gap-2 border-b border-whiteDark px-6 py-4">
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={() => toggleRightDropdown(5)}
          >
            <Heading className="text-lg font-medium">Currency</Heading>

            <div className="flex items-center gap-3">
              <p className="text-base font-normal text-whiteDark">NGN</p>
              <FaChevronRight
                className={`transform text-blueDarker transition-transform ${rightOpenIndex === 5 ? "rotate-90" : "rotate-0"}`}
              />
            </div>
          </div>
          <div
            style={{
              maxHeight: rightOpenIndex === 5 ? "100px" : "0",
              overflow: "hidden",
              transition: "max-height 0.3s ease, opacity 0.3s ease",
            }}
          >
            <p className="text-base font-normal text-whiteDark">
              other content goes in here
            </p>
          </div>

          <div className="py-4">
            <Heading className="text-lg font-medium">Data & Privacy</Heading>
            <p className="text-base font-normal text-whiteDark">
              New Message: Message Content...New Message: Message
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 px-6 py-4">
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={() => toggleRightDropdown(6)}
          >
            <Heading className="text-lg font-medium">Placeholder</Heading>
            <FaChevronRight
              className={`transform text-blueDarker transition-transform ${rightOpenIndex === 6 ? "rotate-90" : "rotate-0"}`}
            />
          </div>
          <div
            style={{
              maxHeight: rightOpenIndex === 6 ? "100px" : "0",
              overflow: "hidden",
              transition: "max-height 0.3s ease, opacity 0.3s ease",
            }}
          >
            <p className="text-base font-normal text-whiteDark">
              Content for the Placeholder section goes here.
            </p>
          </div>
        </div>

        {/* Deactivate or Delete Account Section */}
        <div className="flex flex-col gap-2 border-b border-whiteDark px-6 py-4">
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={() => toggleRightDropdown(7)}
          >
            <Heading className="text-lg font-medium text-error">
              Deactivate or Delete Account
            </Heading>
            <FaChevronRight
              className={`transform text-error transition-transform ${rightOpenIndex === 7 ? "rotate-90" : "rotate-0"}`}
            />
          </div>
          <div
            style={{
              maxHeight: rightOpenIndex === 7 ? "100px" : "0",
              overflow: "hidden",
              transition: "max-height 0.3s ease, opacity 0.3s ease",
            }}
          >
            <p className="text-base font-normal text-whiteDark">
              Content for deactivating or deleting account goes here.
            </p>
          </div>
        </div>
      </aside>
    </section>
  );
}

export default Page;
