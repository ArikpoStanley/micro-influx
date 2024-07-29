import "../globals.css";
import Sidebar from "../components/Sidebar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <div className='mx-auto w-full max-w-screen minDesktop:max-w-[1440px] flex'>
      <Sidebar />
      <main className='px-4 minDesktop:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-6 bg-[#FAFAFA] overflow-y-auto minDesktop:max-h-screen self-scroll scrollbar-none'>
        {children}
      </main>
    </div>
  );
}
