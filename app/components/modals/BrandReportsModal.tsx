// // src/components/Modal.tsx
"use client";
import React, { ReactNode, useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import ModalWrapper from "./BaseModal";
import Image from "next/image";
import { Button } from "@/components/Button";


interface ModalProps {
    isOpen?: boolean;
    onClose?: () => void;
    children: ReactNode;
}

export const BrandReportsModal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
    const ref = useRef<HTMLElement>();
    useEffect(() => {
        ref.current = document.body;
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
    if(!ref.current) return null;
    return ReactDOM.createPortal(
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
            <div
                className="bg-white rounded-lg shadow-lg w-full max-w-md relative"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Section */}
                <div className="bg-white text-primary p-4 rounded-t-lg flex justify-between items-center">
                    <h2 className="text-2xl leading-7 font-bold">Report</h2>
                    <button className="text-primary text-2xl leading-7" onClick={onClose}>
                        &#215; {/* Close button (×) */}
                    </button>
                </div>
                {/* Content Section */}
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>,
        ref.current
    );
};

