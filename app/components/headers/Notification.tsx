import Image from "next/image";
import { BsEnvelopeCheck } from "react-icons/bs";
import { IoClose } from "react-icons/io5";

interface INotificationHeader {
    close: () => void;
}


function NotificationHeader({ close }: INotificationHeader) {
    return (
        <header className="bg-white rounded-2xl flex flex-col w-screen h-screen md:h-auto md:w-[480px] px-4 py-4 md:shadow-[0_0_40px_0_rgba(0,0,0,0.10)]">
            <div className="flex justify-between items-center px-4">
                <p className="font-bold text-[20px] text-blueDarker">Your Notifications</p>

                <div className="hidden md:flex items-center justify-center gap-1 text-whiteDarker">
                    <BsEnvelopeCheck className="size-6 " />
                    <p className="text-base font-normal">Mark all as read</p>
                </div>

                <IoClose className="md:hidden flex" />


            </div>

            <div className="flex justify-between items-center text-base mt-4">
                <div className="border-b-2 border-blueDarker w-full text-center p-4">
                    <p className=" text-blueDarker font-normal cursor-pointer">Unread</p>
                </div>

                <div className="border-b border-whiteDarkHover w-full text-center p-4">
                    <p className="text-whiteDarkHover cursor-pointer">All</p>
                </div>

            </div>

            <div className="flex flex-col">
                {Array(5).fill("").map((_, idx) => (
                    <Notification key={idx} />
                ))}
            </div>

            <div className="flex md:hidden items-center justify-center gap-1 text-blueDarker py-4">
                <BsEnvelopeCheck className="size-6" onClick={close} />
                <p className="text-base font-normal">Mark all as read</p>
            </div>
        </header>
    );
}


// this component represents a single notification inside the notification component
function Notification() {
    return (
        <div className="flex py-6 px-4 justify-between items-start border-t border-whiteDarkHover">
            <div className="flex gap-4 items-center">
                <Image src="/images/campaign1.png" alt="" width={40} height={40} />
                <div className="flex flex-col">
                    <p className="text-blueDarker text-base font-medium">Campaign published successfully</p>
                    <div className="flex text-whiteDarker gap-1 font-normal text-sm items-center">
                        <p>TechGuru Tech Review Series</p>
                        <span className="bg-whiteDarker rounded-full size-1"></span>
                        <p>2 hrs ago</p>
                    </div>
                </div>
            </div>
            <span className="bg-pinkNormal size-2 rounded-full"></span>
        </div>

    );
}


export default NotificationHeader;