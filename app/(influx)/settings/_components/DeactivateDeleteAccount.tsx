import { useState } from "react";

import { FaChevronDown, FaChevronUp } from "react-icons/fa";

import { Button } from "@/components/buttons";
import DeactivateDeleteAccountRadioButton from "@/components/buttons/DeactivateDeleteAccountRadioButton";
import useScreenSize from "@/hooks/useScreenSize";

const DeactivateDeleteAccount = () => {
  const { width } = useScreenSize();
  const isSmallDevice = width < 1280;
  const [isOpen, setIsOpen] = useState(isSmallDevice);

  const toggleIsOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="px-4 pb-6 xl:px-6">
      <div>
        <div
          className="flex cursor-pointer items-center justify-between"
          onClick={toggleIsOpen}
        >
          <h2 className="pb-6 pt-4 text-lg font-medium text-error">
            Deactivate or Delete Account
          </h2>
          {isOpen ? (
            <FaChevronDown className="transform text-blueDarker transition-transform" />
          ) : (
            <FaChevronUp className="transform text-blueDarker transition-transform" />
          )}
        </div>
        {isOpen && (
          <div>
            <p className="mb-6 text-whiteDarker">
              If you want take a brake from Miro-Influx, you can deactivate your
              account. If you want to permanently delete your Miro-Influx
              account let us know.
            </p>

            <div className="flex flex-col gap-2">
              <DeactivateDeleteAccountRadioButton
                name="deactivate-account"
                onChange={() => {}}
                title="Deactivate Account"
                description="Deactivating your account is temporary. Your account will be disabled and your name and photos will be removed from most things you’ve shared. You’ll be able to continue using Micro-Influx"
              />

              <DeactivateDeleteAccountRadioButton
                name="delete-account"
                onChange={() => {}}
                title="Delete Account"
                description="When you delete your Micro-Influx account, you won’t be able to retrieve the content or information that you’ve shared on Micro-Influx. All your previous activities will be deleted."
              />
            </div>

            <div className="mt-6 flex justify-center xl:mt-0 xl:hidden">
              <Button className="h-10 w-max !px-4 !py-2 text-center font-sf text-base font-medium leading-[1.6rem]">
                Continue to account deletion
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeactivateDeleteAccount;
