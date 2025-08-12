import React from "react";

import {
  FacebookIconColored,
  InstagramIconColored,
  LinkedinIconColored,
  TwitterIconColored,
} from "@/helpers/svgs";
import { SocialIconProps } from "@/types";

export default function socialIcon({ icon }: { icon: SocialIconProps }) {
  const icons: { [n: string]: () => React.ReactNode } = {
    X: TwitterIconColored,
    Facebook: FacebookIconColored,
    Instagram: InstagramIconColored,
    LinkedIn: LinkedinIconColored,
  };
  return (
    <a
      href={icon.url}
      target="_blank"
      className="flex h-[40px] w-[40px] items-center justify-center rounded-full shadow-md"
    >
      <div className="flex h-[23px] w-[23px] items-center justify-center">
        {icons[icon.name]()}
      </div>
    </a>
  );
}
