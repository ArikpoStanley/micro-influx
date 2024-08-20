// src/components/Modal.tsx
'use client'
import { Button } from "@/components/Button";
import React, { ReactNode } from 'react';
import ReactDOM from 'react-dom';
import ModalWrapper from './BaseModal';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;

}

export const CampaignReportsModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
    return <ModalWrapper onClose={onClose} isOpen={isOpen}>
        <div className="bg-white text-primary p-4 rounded-lg">
            <div className="header flex justify-between items-center">
                <h2 className="text-2xl leading-7 font-bold">Report</h2>
                <button className="text-primary text-2xl leading-7" onClick={onClose}>
                    &#215; {/* Close button (×) */}
                </button>
            </div>
            <div className="content mt-4">
                <div className="flex flex-col gap-1">
                    <div className="font-normal text-xs text-[#595959] leading-5 mb-4">
                        Venenatis praesent lectus mauris turpis consequat. Venenatis mauris
                        justo scelerisque donec venenatis.
                    </div>

                    <label
                        htmlFor="report"
                        className="block text-base font-medium text-primary mb-2"
                    >
                        Campaign Report
                    </label>
                    <textarea
                        name="report"
                        id="report"
                        cols={30}
                        rows={5}
                        className="w-full p-2 border-[0.5px] border-whiteDark rounded-lg resize-none placeholder:text-xs placeholder:font-normal placeholder:leading-5"
                        placeholder="Enter your Campaign Report here"
                    ></textarea>

                    <div>
                        <div className="flex font-medium text-base text-blueDarker leading-6 tracking-tighter mb-2">
                            <div className="hidden sm:block">Add Attachements</div>

                            <div className="sm:hidden">Add Attachement(s)</div>
                        </div>
                        <div className="flex justify-center w-[132px] h-[132px] items-center border-2 rounded-lg border-blueDarker text-3xl text-blueDarker cursor-pointer">
                            +
                        </div>
                        <div className="mt-4">
                            <Button
                                label="Submit Report"
                                type="fill"
                                onClick={() => {
                                    //TODO: implement this method
                                }}
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </ModalWrapper>
};
