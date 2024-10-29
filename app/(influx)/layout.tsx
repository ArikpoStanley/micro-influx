import Sidebar from "../components/Sidebar";
import "../globals.css";

export type forwardsOrBackwards = "forwards" | "backwards";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-w-[100vw] minDesktop:max-w-[75vw]">
      <Sidebar />
      <main className="main w-full overflow-x-hidden overflow-y-auto bg-white px-2 py-4 md:bg-whiteLightHover minDesktop:mx-auto minDesktop:max-h-screen minDesktop:py-10 ipadMiniAbove:px-6">
        {children}
      </main>
    </div>
  );
}
