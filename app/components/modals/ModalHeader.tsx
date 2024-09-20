import React from "react";

interface ModalHeaderProps {
  title?: string;
  onClose?: () => void;
  titleClassName?: string; // Add this prop for styling
}

export const ModalHeader = ({
  title,
  onClose,
  titleClassName,
}: ModalHeaderProps) => {
  return (
    <div className="header flex items-center justify-between">
      <h2
        className={`text-[25px] font-bold leading-7 text-blueDarker ${titleClassName}`}
      >
        {title}
      </h2>
      <button
        className="text-[25px] leading-7 text-blueDarker"
        onClick={onClose}
      >
        &#215; {/* Close button (×) */}
      </button>
    </div>
  );
};
