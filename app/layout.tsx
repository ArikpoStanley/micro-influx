'use client'

import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import { usePathname } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "Micro-Influx",
//   description: "Billion Dollar App",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex gap-5 mx-auto w-full max-w-screen lg:max-w-[1440px]">
          {pathname === '/' ? "Header" : <Sidebar />}
          {children}
        </div>
      </body>
    </html>
  );
}
