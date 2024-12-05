"use client";

import { useEffect } from "react";

import MobileSideNav from "@/components/MobileSideNav";
import { cn } from "@/helpers/utility";
import { useGlobalStore } from "@/stores/globalStore";

const ipadBreakPoint = 1040;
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
    const callback: ResizeObserverCallback = (entries) => {
      const body = entries[0];
      if (body.contentRect.width > ipadBreakPoint && showSideNav) {
        setShowSideNav("false");
      }
    };
    const observer = new ResizeObserver(callback);
    observer.observe(document.body);
    return () => {
      observer.disconnect();
    };
  }, [setShowSideNav, showSideNav]);
  return (
    <>
      {showSideNav === "true" && (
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
      )}
    </>
  );
};

export default MobileSideNavMenu;
