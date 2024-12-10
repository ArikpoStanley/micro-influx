import React, { useState } from "react";

import { FaChevronDown, FaChevronUp } from "react-icons/fa";

interface LanguageRegionsOption {
  label: string;
  value: string;
}

const languageOptions: LanguageRegionsOption[] = [
  { label: "Arabic", value: "Arabic" },
  { label: "Chinese", value: "Chinese" },
  { label: "English", value: "English" },
  { label: "French", value: "French" },
  { label: "Hindi", value: "Hindi" },
];

const timeZoneOptions: LanguageRegionsOption[] = [
  { label: "Coordinated Universal Time", value: "UTC+0" },
  { label: "Central European Time", value: "UTC+1" },
  { label: "Eastern European Time", value: "UTC+2" },
  { label: "Indian Standard Time", value: "UTC+5:30" },
  { label: "Australian Eastern Standard Time", value: "UTC+10" },
];

const currencyOptions: LanguageRegionsOption[] = [
  { label: "Euro", value: "Euro" },
  { label: "Indian Rupee", value: "EUR" },
  { label: "Japanese Yen", value: "INR" },
  { label: "United States Dollar", value: "USD" },
  { label: "Naira", value: "NGN" },
];

const LanguageRegion: React.FC = () => {
  const [language, setLanguage] = useState("English");
  const [timeZone, setTimeZone] = useState("UTC+1");
  const [currency, setCurrency] = useState("NGN");

  const [islanguageOpen, setIslanguageOpen] = useState(false);
  const [isTimeZoneOpen, setIsTimeZoneOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

  const handleLanguageChange = (value: string) => {
    setLanguage(value);
    setIslanguageOpen(false);
  };

  const handleTimeZoneChange = (value: string) => {
    setTimeZone(value);
    setIsTimeZoneOpen(false);
  };

  const handleCurrencyChange = (value: string) => {
    setCurrency(value);
    setIsCurrencyOpen(false);
  };

  const toggleLanguageDropdown = () => {
    setIslanguageOpen((prev) => !prev);
  };

  const toggleTimeZoneDropdown = () => {
    setIsTimeZoneOpen((prev) => !prev);
  };

  const toggleCurrencyDropdown = () => {
    setIsCurrencyOpen((prev) => !prev);
  };

  return (
    <div className="">
      <div className="space-y-4">
        <div
          className={`border-b ${islanguageOpen ? "pb-[1.25rem] pt-[0.75rem]" : ""}`}
        >
          <div className="px-4 md:px-6">
            <label
              className={`${islanguageOpen ? "mb-6" : "py-4"} flex items-center justify-between font-medium`}
            >
              <button
                onClick={toggleLanguageDropdown}
                className="font-sf text-base font-medium leading-[1.6rem] text-blueDarker md:text-[1.25rem] md:leading-[2rem]"
              >
                Language
              </button>{" "}
              <button
                onClick={toggleLanguageDropdown}
                className="flex items-center gap-[0.875rem] font-sf font-medium leading-[1.6rem] text-blueDarker"
              >
                {language}{" "}
                {islanguageOpen ? (
                  <FaChevronUp className="transform text-blueDarker transition-transform" />
                ) : (
                  <FaChevronDown className="transform text-blueDarker transition-transform" />
                )}
              </button>
            </label>
            {islanguageOpen && (
              <div className="flex flex-col items-start gap-[1.125rem]">
                {languageOptions.map((option) => (
                  <button
                    key={option.value}
                    className={`font-sf text-base font-medium leading-[1.6rem] ${
                      option.value === language
                        ? "text-blueDarker"
                        : "text-whiteDarker"
                    }`}
                    onClick={() => handleLanguageChange(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className={`border-b ${isTimeZoneOpen ? "pb-[1.25rem]" : ""}`}>
          <div className="px-4 md:px-6">
            <label
              className={`${isTimeZoneOpen ? "mb-6" : "pb-4"} flex items-center justify-between font-medium`}
            >
              <button
                onClick={toggleTimeZoneDropdown}
                className="font-sf text-base font-medium leading-[1.6rem] text-blueDarker md:text-[1.25rem] md:leading-[2rem]"
              >
                Time Zone
              </button>{" "}
              <button
                onClick={toggleTimeZoneDropdown}
                className="flex items-center gap-[0.875rem] font-sf font-medium leading-[1.6rem] text-blueDarker"
              >
                {timeZone}{" "}
                {isTimeZoneOpen ? (
                  <FaChevronUp className="transform text-blueDarker transition-transform" />
                ) : (
                  <FaChevronDown className="transform text-blueDarker transition-transform" />
                )}
              </button>
            </label>
            {isTimeZoneOpen && (
              <div className="flex flex-col items-start gap-[1.125rem]">
                {timeZoneOptions.map((option) => (
                  <button
                    key={option.value}
                    className={`flex w-full items-center justify-between font-sf text-base font-medium leading-[1.6rem] ${
                      option.value === timeZone
                        ? "text-blueDarker"
                        : "text-whiteDarker"
                    }`}
                    onClick={() => handleTimeZoneChange(option.value)}
                  >
                    <div className="text-whiteDarker">{option.label}</div>
                    <div>{option.value}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className={`border-b ${isCurrencyOpen ? "pb-[1.25rem]" : ""}`}>
          <div className="px-4 md:px-6">
            <label
              className={`${isCurrencyOpen ? "mb-6" : "pb-4"} flex items-center justify-between font-medium`}
            >
              <button
                onClick={toggleCurrencyDropdown}
                className="font-sf text-base font-medium leading-[1.6rem] text-blueDarker md:text-[1.25rem] md:leading-[2rem]"
              >
                Currency
              </button>{" "}
              <button
                onClick={toggleCurrencyDropdown}
                className="flex items-center gap-[0.875rem] font-sf font-medium leading-[1.6rem] text-blueDarker"
              >
                {currency}{" "}
                {isCurrencyOpen ? (
                  <FaChevronUp className="transform text-blueDarker transition-transform" />
                ) : (
                  <FaChevronDown className="transform text-blueDarker transition-transform" />
                )}
              </button>
            </label>
            {isCurrencyOpen && (
              <div className="flex flex-col items-start gap-[1.125rem]">
                {currencyOptions.map((option) => (
                  <button
                    key={option.value}
                    className={`flex w-full items-center justify-between font-sf text-base font-medium leading-[1.6rem] ${
                      option.value === currency
                        ? "text-blueDarker"
                        : "text-whiteDarker"
                    }`}
                    onClick={() => handleCurrencyChange(option.value)}
                  >
                    <div className="text-whiteDarker">{option.label}</div>
                    <div>{option.value}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageRegion;
