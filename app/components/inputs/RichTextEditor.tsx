"use client";

import dynamic from "next/dynamic";
import React, { useState } from "react";

import { FaTelegramPlane } from "react-icons/fa";
import "react-quill/dist/quill.snow.css";

const DynamicQuill = dynamic(() => import("react-quill"));

function RichTextEditor() {
  const [value, setValue] = useState("");
  const modules = {
    toolbar: [
      [
        "bold",
        "italic",
        "underline",
        "strike",
        "link",
        "image",
        "video",
        { list: "bullet" },
      ],
    ],
  };
  return (
    <div className="relative flex">
      <DynamicQuill
        modules={modules}
        value={value}
        onChange={setValue}
        placeholder="Send a message"
        className="text-editor flex w-full flex-col rounded border border-blueDarker bg-white placeholder:text-whiteDark"
      />
   <div className="flex items-center absolute bottom-2 right-[20px] ">
  <svg
  className="cursor-pointer"
    width="8"
    height="15"
    viewBox="0 0 8 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3.66667 14.1673C2.64444 14.1673 1.77778 13.8118 1.06667 13.1007C0.355555 12.3895 0 11.5229 0 10.5007V3.50065C0 2.76732 0.261111 2.13954 0.783333 1.61732C1.30556 1.0951 1.93333 0.833984 2.66667 0.833984C3.4 0.833984 4.02778 1.0951 4.55 1.61732C5.07222 2.13954 5.33333 2.76732 5.33333 3.50065V9.83398C5.33333 10.3007 5.17222 10.6951 4.85 11.0173C4.52778 11.3395 4.13333 11.5007 3.66667 11.5007C3.2 11.5007 2.80556 11.3395 2.48333 11.0173C2.16111 10.6951 2 10.3007 2 9.83398V3.50065H3V9.83398C3 10.0229 3.064 10.1813 3.192 10.3093C3.32 10.4373 3.47822 10.5011 3.66667 10.5007C3.85556 10.5007 4.014 10.4367 4.142 10.3087C4.27 10.1807 4.33378 10.0224 4.33333 9.83398V3.50065C4.33333 3.03398 4.17222 2.63954 3.85 2.31732C3.52778 1.9951 3.13333 1.83398 2.66667 1.83398C2.2 1.83398 1.80556 1.9951 1.48333 2.31732C1.16111 2.63954 1 3.03398 1 3.50065V10.5007C1 11.234 1.26111 11.8618 1.78333 12.384C2.30556 12.9062 2.93333 13.1673 3.66667 13.1673C4.4 13.1673 5.02778 12.9062 5.55 12.384C6.07222 11.8618 6.33333 11.234 6.33333 10.5007V3.50065H7.33333V10.5007C7.33333 11.5229 6.97778 12.3895 6.26667 13.1007C5.55555 13.8118 4.68889 14.1673 3.66667 14.1673Z"
      fill="#053559"
    />
  </svg>
  <div className="mx-2 h-5 w-px bg-gray-300"></div>
  <FaTelegramPlane className="h-5 w-5 text-blueDarker hover:cursor-pointer" />
</div>

    </div>
  );
}

export default RichTextEditor;
