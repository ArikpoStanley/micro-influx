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
<<<<<<< HEAD
      <main className='px-2 minDesktop:mx-auto w-full py-4 minDesktop:py-10 ipadMiniAbove:px-6 bg-white md:bg-whiteLightHover overflow-y-auto minDesktop:max-h-screen self-scroll'>
=======
      <main className='px-2 minDesktop:mx-auto w-full py-4 minDesktop:py-10 ipadMiniAbove:px-6 md:bg-[#FAFAFA] bg-white  overflow-y-auto minDesktop:max-h-screen self-scroll'>
>>>>>>> efdd4f1486ffb852ff17b4f1806a5fb2ae82edd4
        {children}
      </main>
    </div>
  );
}
