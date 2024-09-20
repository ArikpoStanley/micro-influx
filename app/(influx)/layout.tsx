"use client";

import { useState } from "react";

import { cn } from "@/helpers/utility";

import Sidebar from "../components/Sidebar";
import "../globals.css";

export type forwardsOrBackwards = "forwards" | "backwards";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="max-w-screen mx-auto flex w-full minDesktop:max-w-[1440px]">
      <Sidebar />
      <main className="main w-full overflow-y-auto bg-white px-2 py-4 md:bg-whiteLightHover minDesktop:mx-auto minDesktop:max-h-screen minDesktop:py-10 ipadMiniAbove:px-6">
        {children}
      </main>
    </div>
  );
}
