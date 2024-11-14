import { useEffect } from "react";

import MobileSideNav from "@/components/MobileSideNav";
import { useGlobalStore } from "@/stores/globalStore";

const MobileSideNavMenu = () => {
  const { showSideNav, setShowSideNav } = useGlobalStore((state) => ({
    showSideNav: state.showSideNav,
    setShowSideNav: state.setShowSideNav,
  }));

  useEffect(() => {
    if (showSideNav === "true") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "scroll";
    }
    return () => {
      document.body.style.overflow = "scroll";
    };
  }, [showSideNav]);
  return (
    <div
      className="fixed bottom-0 left-0 right-0 top-0 z-50 flex min-h-screen w-full overflow-hidden bg-black/50"
      onClick={() => setShowSideNav("false")}
    >
      <div className="ml-auto h-screen w-[300px] overflow-y-scroll bg-white transition-all scrollbar-none">
        <MobileSideNav />
      </div>
    </div>
  );
};

export default MobileSideNavMenu;
