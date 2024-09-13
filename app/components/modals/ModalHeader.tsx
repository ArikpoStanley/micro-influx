import React from 'react';

interface ModalHeaderProps {
  title?: string;
  onClose?: () => void;
  titleClassName?: string; // Add this prop for styling
}

export const ModalHeader = ({ title, onClose, titleClassName }: ModalHeaderProps) => {
  return (
    <div className="header flex justify-between items-center">
      <h2 className={`text-[25px] text-blueDarker leading-7 font-bold ${titleClassName}`}>
        {title}
      </h2>
      <button
        className="text-blueDarker text-[25px] leading-7"
        onClick={onClose}
      >
        &#215; {/* Close button (×) */}
      </button>
    </div>
  );
};
