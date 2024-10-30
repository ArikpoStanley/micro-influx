import { BsEnvelopeCheck } from "react-icons/bs";
function NotificationHeader() {
    return (
        <header className="bg-white rounded-2xl flex flex-col w-[480px] px-4 py-4">
            <div className="flex justify-between items-center">
                <p className="font-bold text-[20px] text-blueDarker">Your Notifications</p>

                <div className="flex items-center justify-center gap-1 text-whiteDarker">
                    <BsEnvelopeCheck className="size-6 " />
                    <p className="text-base font-normal">Mark all as read</p>
                </div>
            </div>

            <div className="flex justify-between items-center text-base mt-4">
                <div className="border-b-2 border-blueDarker w-full text-center p-4">
                    <p className=" text-blueDarker font-normal">Unread</p>
                </div>

                <div className="border-b border-whiteDarkHover w-full text-center p-4">
                    <p className="text-whiteDarkHover">All</p>
                </div>

            </div>
        </header>
    );
}

export default NotificationHeader;