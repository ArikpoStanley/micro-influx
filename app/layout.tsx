'use client';

import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import { usePathname } from "next/navigation";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { isAuthPage } from "./helpers";
import useShowSidebar from "./hooks/useShowSidebar";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const showSidebar = useShowSidebar();

  return (
    <html lang="en">
      <body className={inter.className}>
        <div className='mx-auto w-full max-w-screen minDesktop:max-w-[1440px]'>
          {isAuthPage(pathname) ?
            <div className="auth-layout">
              {children}
            </div> :
            showSidebar ?
              <div className="flex justify-evenly">
                <Sidebar />
                <div className="overflow-y-auto max-h-screen chat scrollbar-none">{children}</div>
              </div> :
              <div className="pt-1 minDesktop:pt-6 px-4 minDesktop:px-10">
                <Header />
                {children}
                <Footer />
              </div>
          }
        </div>
      </body>
    </html>
  );
}
