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
    <div className={`header flex items-center justify-between ${headerClassName}`}
    > 
  <div className="flex flex-row gap-5 items-center">
  <svg onClick={onClose} className="cursor-pointer"  width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 1L1 9L9 17" stroke="#053559" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <h2 className={`ipadMiniAbove:text-[25px] text-20px font-bold leading-7 ${titleClassName}`}>
        {title}
      </h2>
  </div>

      <button
        className={`text-[25px] leading-7 ${closeButtonClassName}`}
        onClick={onClose}
      >
        &#215; {/* Close button (×) */}
      </button>
    </div>
  );
};
