import React from "react";

interface ModalHeaderProps {
  title?: string;
  onClose?: () => void;
  titleClassName?: string; 
  headerClassName?: string;
  closeButtonClassName?: string;
}

export const ModalHeader = ({
  title,
  onClose,
  titleClassName,
  headerClassName,
  closeButtonClassName,
}: ModalHeaderProps) => {
  return (
    <div className={`header flex items-center justify-between ${headerClassName}`}>
      <h2
        className={`text-[20px] font-bold leading-7 ${titleClassName}`}
      >
        {title}
      </h2>
      <button
        className={`text-[25px] leading-7 ${closeButtonClassName}`}
        onClick={onClose}
      >
        &#215; {/* Close button (×) */}
      </button>
    </div>
  );
};
