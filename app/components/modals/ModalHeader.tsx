import React from 'react'

interface ModalHeaderProps {
    title: string;
    onClose?: () => void;
}

export const ModalHeader = ({title, onClose}: ModalHeaderProps) => {
  return (
    <div className="header flex justify-between items-center">
                <h2 className="text-2xl leading-7 font-bold">{title}</h2>
                <button className="text-primary text-2xl leading-7" onClick={onClose}>
                    &#215; {/* Close button (×) */}
                </button>
            </div>
  )
}
