"use client";

import { settingOptions } from "../layout";

export default function SettingSectionPage({
  params,
}: {
  params: { section: string };
}) {
  const settingSection = settingOptions.find(
    (option) => option.slug === params.section
  );

  return (
    <>
      <div className="hidden border-b px-4 py-4 xl:block xl:px-6">
        <h2 className="mb-1 text-lg font-medium text-blueDarker">
          {settingSection && settingSection.title}
        </h2>
        <p className="hidden text-base font-normal text-[#737373] xl:block">
          {settingSection && settingSection.description}
        </p>
      </div>
      <div className="mt-[1.625rem] xl:mt-0">
        {settingSection && <settingSection.component />}
      </div>
    </>
  );
}
