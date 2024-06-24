// src/components/Modal.tsx
import React, { ReactNode, useEffect } from 'react';
import ReactDOM from 'react-dom';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
}

export const EarningHistoryModal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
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
                className="bg-white rounded-lg shadow-lg w-full max-w-md relative"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Section */}
                <div className="bg-[#053559] text-white p-4 rounded-t-lg flex justify-between items-center">
                    <h2 className="text-xs font-bold m-auto">Transaction Receipt</h2>
                    <button className="text-white text-2xl hover:text-gray-300" onClick={onClose}>
                        &#215; {/* Close button (×) */}
                    </button>
                </div>
                {/* Content Section */}
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>,
        document.body
    );
};


