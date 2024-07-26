import { Inter } from "next/font/google";
import "../globals.css";
import Sidebar from "../components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body className={inter.className}>
        <div className='mx-auto w-full max-w-screen minDesktop:max-w-[1440px] flex'>
            <Sidebar />
            <main className='px-4 minDesktop:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-6 bg-[#FAFAFA]'>
              {children}
            </main>
        </div>
      </body>
    </html>
  );
}
