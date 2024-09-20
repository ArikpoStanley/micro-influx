import Image from "next/image";
import React from "react";

import { FaChevronRight } from "react-icons/fa";
import { MdManageAccounts } from "react-icons/md";

import { Heading } from "@/components/texts";

function page() {
  return (
    <section className="flex gap-12">
      <aside className="md:w-2/5">
        <Heading className="text-[18px]">Settings</Heading>
        {/* settings container */}
        <div>
          {Array(6)
            .fill(0)
            .map((_, idx) => (
              <div key={idx} className="flex border-b border-greyLight p-4">
                {/* icon */}
                <div className="mr-2">
                  <MdManageAccounts className="h-6 w-6 text-blueDarker" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <Heading className="text-[20px] font-medium text-blueDarker">
                      Account Settings
                    </Heading>
                    <FaChevronRight className="text-blueDarker" />
                  </div>
                  <p className="text-base font-normal text-whiteDarker">
                    Mattis adipiscing nec vitae mattis lectus id aenean
                    faucibus. Feugiat augue consequat dolor phasellus ut
                    convallis egestas massa.
                  </p>
                </div>
              </div>
            ))}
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
          <div className="flex items-center justify-between">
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
            <FaChevronRight className="text-blueDarker" />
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
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Heading className="text-lg font-medium">
                Email Notification
              </Heading>
            </div>
            <FaChevronRight className="text-blueDarker" />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Heading className="text-lg font-medium">
                In-App Notification
              </Heading>
            </div>
            <FaChevronRight className="text-blueDarker" />
          </div>

          <div className="py-4">
            <Heading className="text-lg font-medium">Language & Region</Heading>
            <p className="text-base font-normal text-whiteDark">
              New Message: Message Content...New Message: Message
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-b border-whiteDark px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Heading className="text-lg font-medium">
                Language Preference
              </Heading>
            </div>
            <div className="flex gap-3">
              <p className="text-base font-normal text-whiteDark">English</p>
              <FaChevronRight className="text-blueDarker" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Heading className="text-lg font-medium">Time Zone</Heading>
            </div>
            <div className="flex gap-3">
              <p className="text-base font-normal text-whiteDark">UTC +1</p>
              <FaChevronRight className="text-blueDarker" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Heading className="text-lg font-medium">Currency</Heading>
            </div>
            <div className="flex gap-3">
              <p className="text-base font-normal text-whiteDark">NGN</p>
              <FaChevronRight className="text-blueDarker" />
            </div>
          </div>

          <div className="py-4">
            <Heading className="text-lg font-medium">Data & Privacy</Heading>
            <p className="text-base font-normal text-whiteDark">
              New Message: Message Content...New Message: Message
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-b border-whiteDark px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Heading className="text-lg font-medium">
                Language Preference
              </Heading>
            </div>
            <div className="flex gap-3">
              <p className="text-base font-normal text-whiteDark">English</p>
              <FaChevronRight className="text-blueDarker" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Heading className="text-lg font-medium">Time Zone</Heading>
            </div>
            <div className="flex gap-3">
              <p className="text-base font-normal text-whiteDark">UTC +1</p>
              <FaChevronRight className="text-blueDarker" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Heading className="text-lg font-medium">Currency</Heading>
            </div>
            <div className="flex gap-3">
              <p className="text-base font-normal text-whiteDark">NGN</p>
              <FaChevronRight className="text-blueDarker" />
            </div>
          </div>

          <div className="py-4">
            <Heading className="text-lg font-medium">Data & Privacy</Heading>
            <p className="text-base font-normal text-whiteDark">
              New Message: Message Content...New Message: Message
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-4 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Heading className="text-lg font-medium">Placeholder</Heading>
            </div>
            <FaChevronRight className="text-blueDarker" />
          </div>

          <div className="py-4 text-error">
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Heading className="text-lg font-medium text-error">
                  Deactivate or Delete Account
                </Heading>
              </div>
              <FaChevronRight className="text-error" />
            </div>{" "}
          </div>
        </div>
      </aside>
    </section>
  );
}

export default page;
