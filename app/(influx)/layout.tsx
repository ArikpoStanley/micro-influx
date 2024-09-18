'use client';
import "../globals.css";
import Sidebar from "../components/Sidebar";
import { useState } from "react";
import { cn } from "@/helpers/utility";

export type forwardsOrBackwards = 'forwards'| 'backwards';
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className='mx-auto w-full max-w-screen minDesktop:max-w-[1440px] flex'>
      <Sidebar/>
      <main className='px-2 minDesktop:mx-auto w-full py-4 minDesktop:py-10 ipadMiniAbove:px-6 bg-white md:bg-whiteLightHover overflow-y-auto minDesktop:max-h-screen main'>
        {children}
      </main>
    </div>
  );
}
