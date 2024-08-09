'use client'
import React, { ReactNode, useEffect } from 'react';
import ReactDOM from 'react-dom';

interface ModalProps {
    isOpen?: boolean;
    onClose?: () => void;
    children: ReactNode;
}

export const BrandCampaignModal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }

        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    if (!isOpen) {
        return null;
    }

    return ReactDOM.createPortal(
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
            <div
                className="bg-white rounded-lg pb-4 px-4 shadow-lg w-full max-w-md h-[448px] md:h-[364px] relative"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Section */}
                <div className="bg-white text-primary rounded-t-lg flex justify-between items-center">
                    <h2 className="text-2xl leading-7 font-bold"></h2>
                    <button className="text-primary text-2xl leading-7" onClick={onClose}>
                        &#215; {/* Close button (×) */}
                    </button>
                </div>
                {/* Content Section */}
                <div>
                    {children}
                </div>
            </div>
        </div>,
        document.body
    );
};
