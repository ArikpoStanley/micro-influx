"use client";

import { useEffect, useState } from "react";

interface ImageSize {
  width: number;
  height: number;
}

interface ImageSizes {
  [key: string]: ImageSize;
  default: ImageSize;
}

const useResponsiveImageSize = (sizes: ImageSizes) => {
  const [imageSize, setImageSize] = useState<ImageSize>({
    width: sizes.default.width,
    height: sizes.default.height,
  });

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;

      for (const [breakpoint, size] of Object.entries(sizes)) {
        if (screenWidth < parseInt(breakpoint)) {
          setImageSize({ width: size.width, height: size.height });
          return;
        }
      }

      setImageSize({
        width: sizes.default.width,
        height: sizes.default.height,
      });
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [sizes]);

  return imageSize;
};

export default useResponsiveImageSize;
