// src/components/Modal.tsx
'use client'
import React, { ReactNode, useEffect } from 'react';
import ReactDOM from 'react-dom';

interface ModalProps {
    isOpen?: boolean;
    onClose?: () => void;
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


























// Modal Function

// const [isModalOpen, setIsModalOpen] = useState(false);

// const openModal = () => {
//   setIsModalOpen(true);
// };

// const closeModal = () => {
//   setIsModalOpen(false);
// };

  




// Modal component


// <button
//         onClick={openModal}
//         className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//       >
//         Open Modal
//       </button>

//       <EarningHistoryModal isOpen={isModalOpen} onClose={closeModal}>
//         <div className="flex flex-col gap-1">
//           <div className="border-[0.4px] rounded border-[#B4B7BA]">
//             <div className=" border-black mx-2 my-2">
//               <h1 className="font-normal text-xs leading-5 text-[#595959]">
//                 Transaction ID:{" "}
//                 <span className="text-xs font-medium leading-6 text-[#053559]">
//                   GhJkLmNpQrStUvWxYzAbCdEf
//                 </span>
//               </h1>

//               <h1 className="font-normal text-xs leading-5 text-[#595959]">
//                 Payment Method:{" "}
//                 <span className="text-xs font-medium leading-6 text-[#053559]">
//                   Escrow
//                 </span>
//               </h1>

//               <h1 className="font-normal text-xs leading-5 text-[#595959]">
//                 Transaction Date:{" "}
//                 <span className="text-xs font-medium leading-6 text-[#053559]">
//                   Feb 24th, 2023.
//                 </span>
//               </h1>
//             </div>
//           </div>

//           <div className=" flex border-[0.4px] rounded border-[#B4B7BA] ">
//             <div className="  border-black mx-2 my-2">
//               <h1 className="font-normal text-xs leading-5 text-[#595959]">
//                 Brand's Name
//               </h1>

//               <p className="font-medium text-xs text-[#053559]">
//                 James Micheal
//               </p>
//             </div>

//             <div className="  border-black mx-24 my-2">
//               <h1 className="font-normal text-xs leading-5 text-[#595959]">
//                 Influencer's Name
//               </h1>

//               <p className="font-medium text-xs text-[#053559]">
//                 Olivia Jacobs
//               </p>
//             </div>
//           </div>

//           <div className="border-[0.4px] rounded border-[#B4B7BA]">
//             <div className="  border-black mx-2">
//               <h1 className="font-normal text-xs leading-5 text-[#595959] mt-2">
//                 Campaign Title
//               </h1>

//               <p className="font-bold text-xs text-[#053559] leading-6">
//                 TechGuru Tech Review Series
//               </p>
//             </div>

//             <div className="  border-black mx-2">
//               <h1 className="font-normal text-xs leading-5 text-[#595959]">
//                 Amount
//               </h1>

//               <p className="font-bold text-base text-[#053559] leading-6">
//                 $2,500.00
//               </p>
//             </div>

//             <div className=" flex mt-1">
//               <div className="  border-black mx-2">
//                 <h1 className="font-normal text-xs leading-5 text-[#595959]">
//                   Start Date
//                 </h1>

//                 <p className="font-medium text-xs text-[#053559]">
//                   22nd Feb, 2024
//                 </p>
//               </div>

//               <div className="  border-black mx-12">
//                 <h1 className="font-normal text-xs leading-5 text-[#595959]">
//                   End Date
//                 </h1>

//                 <p className="font-medium text-xs text-[#053559]">
//                   24th Feb, 2024
//                 </p>
//               </div>
//             </div>

//             <div className=" flex my-2">
//               <div className="  border-black mx-2">
//                 <h1 className="font-normal text-xs leading-5 text-[#595959]">
//                   Campaign Description
//                 </h1>

//                 <p className="font-normal text-xs text-[#0D1821] leading-5">
//                   Egestas ullamcorper aliquam odio et. Non et dignissim eget
//                   congue arcu leo lectus risus integer. Id laoreet suspendisse
//                   sit scelerisque venenatis sit odio. Et suspendisse praesent
//                   ligula non vitae sed volutpat nascetur. Quis vitae maecenas
//                   tortor consectetur velit. Interdum pellentesque pellentesque
//                   in mauris condimentum.Egestas ullamcorper aliquam odio et. Non
//                   et dignissim eget congue arcu leo lectus risus
//                 </p>
//               </div>
//             </div>
//           </div>

//           <button
//             onClick={closeModal}
//             className=" flex  justify-center gap-1  px-4 py-2 w-auto bg-[#053559] text-white font-medium text-xs rounded hover:bg-[#053559] mt-2"
//           >
//             <svg
//               width="14"
//               height="14"
//               viewBox="0 0 14 14"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 d="M1.66797 9.83463V11.168C1.66797 11.5216 1.80844 11.8607 2.05849 12.1108C2.30854 12.3608 2.64768 12.5013 3.0013 12.5013H11.0013C11.3549 12.5013 11.6941 12.3608 11.9441 12.1108C12.1942 11.8607 12.3346 11.5216 12.3346 11.168V9.83463M3.66797 5.83464L7.0013 9.16797M7.0013 9.16797L10.3346 5.83464M7.0013 9.16797V1.16797"
//                 stroke="white"
//                 stroke-width="1.5"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               />
//             </svg>
//             <div>Download Transaction Receipt</div>
//           </button>
//         </div>
//       </EarningHistoryModal>