import React from "react";

import { ButtonOptionProps } from "@/types";

export default function MediumBtn({ options }: { options: ButtonOptionProps }) {
  return (
    <a
      href={options.path}
      className={`bg-${options.type} flex lg:w-[212px] w-[160px] justify-center rounded-full py-3 text-white`}
    >
      {options.icon && <div>{options.icon}</div>}
      <p className="font-medium">{options.name}</p>
    </a>
  );
}
