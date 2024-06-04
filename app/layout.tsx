'use client'

import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import { usePathname } from "next/navigation";
import Header from "./components/Header";
import { SidebarPages } from "./data/appData";
import Footer from "./components/Footer";
import { isCampaignsPage } from "./helpers";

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
        <div className='mx-auto w-full max-w-screen minDesktop:max-w-[1440px]'>
          {SidebarPages.includes(pathname) || isCampaignsPage(pathname) ?
            <div className="flex gap-5">
              <Sidebar />
              {children}
            </div> :
            <div className="pt-1 minDesktop:pt-6 px-4 minDesktop:px-10">
              <Header />
              {children}
              <Footer />
            </div>}
        </div>
      </body>
    </html>
  );
}
