"use client";

import dynamic from "next/dynamic";
import React, { useState } from "react";

import { FaTelegramPlane } from "react-icons/fa";
import ReactQuill from "react-quill";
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
      <FaTelegramPlane className="absolute bottom-2 right-[20px] h-5 w-5 self-end text-blueDarker hover:cursor-pointer" />
    </div>
  );
}

export default RichTextEditor;
