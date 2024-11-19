import { useEffect } from "react";

import MobileSideNav from "@/components/MobileSideNav";
import { cn } from "@/helpers/utility";
import { useGlobalStore } from "@/stores/globalStore";

const mobileBreakPoint = 768;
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

  useEffect(() => {
    // close the side nav when the window resizes
    window.addEventListener("resize", () => {
      if (window.innerWidth > mobileBreakPoint) {
        setShowSideNav("false");
      }
    });
    return () => {
      window.removeEventListener("resize", () => {
        setShowSideNav("false");
      });
    };
  });
  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 top-0 z-50 flex min-h-screen w-full overflow-hidden bg-black/50",
        showSideNav ? "side-nav-open" : "side-nav-closed"
      )}
      onClick={() => setShowSideNav("false")}
    >
      <div className="side-bar-content ml-auto h-screen w-[300px] overflow-y-scroll bg-white transition-all scrollbar-none">
        <MobileSideNav />
      </div>
    </div>
  );
};

export default MobileSideNavMenu;
