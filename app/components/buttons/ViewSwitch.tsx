
"use client";
import { useState } from "react";
import { IoIosList } from "react-icons/io";
import { IoGridOutline } from "react-icons/io5";

type ViewSwitchProps = {
    toggleView: (view: "list" | "grid") => void;
};
type View = "list" | "grid"

function ViewSwitch({ toggleView }: ViewSwitchProps) {
    const [view, setView] = useState<View>("list");

    const handleViewChange = (newView: View) => {
        setView(newView);
        toggleView(newView);
    };

    return (
        <div className='md:flex justify-center items-center gap-2 hidden'>
            <span className={`p-[6px] rounded-lg cursor-pointer ${view === "grid" ? "bg-blueLight" : null}`}>
                <IoGridOutline className='size-6 text-blueDarker' onClick={() => handleViewChange("grid")} />
            </span>
            <span className={`p-[6px] rounded-lg cursor-pointer ${view === "list" ? "bg-blueLight" : null}`}>
                <IoIosList className='size-6 text-blueDarker' onClick={() => handleViewChange("list")} />
            </span>
        </div>
    );
}

export default ViewSwitch;