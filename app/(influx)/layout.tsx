import Sidebar from "../components/Sidebar";
import "../globals.css";
import MobileSideNavMenu from "./dashboard/components/MobileSideNavMenu";

export type forwardsOrBackwards = "forwards" | "backwards";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex">
      <Sidebar />
      <MobileSideNavMenu />
      <main className="main w-full overflow-y-auto overflow-x-hidden bg-white px-2 py-4 md:bg-whiteLightHover minDesktop:mx-auto minDesktop:max-h-screen minDesktop:py-10 ipadMiniAbove:px-6">
        {children}
      </main>
    </div>
  );
}
