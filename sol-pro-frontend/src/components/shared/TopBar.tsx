import React from "react";
import myIcon1 from "./../../assets/social-icon-1.png";
import myIcon2 from "./../../assets/social-icon-2.png";
import myIcon3 from "./../../assets/social-icon-3.png";
import myIcon4 from "./../../assets/social-icon-4.png";

const TopBar: React.FC = () => {
    return (
        <div className="hidden sm:block w-full bg-[#1F8F6A] text-white text-sm py-2 px-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#E5C466] self-center"></span>
                        <p className="leading-none">7631 Sabina Park, 115 Devon Isle, USA</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#E5C466] self-center"></span>
                        <p className="leading-none">info@domain.com</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#E5C466] self-center"></span>
                        <p className="leading-none">(+1) 987 654 3210</p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <img src={myIcon1} alt="icon" className="h-7 w-7 object-contain" />
                    <img src={myIcon2} alt="icon" className="h-7 w-7 object-contain" />
                    <img src={myIcon3} alt="icon" className="h-7 w-7 object-contain" />
                    <img src={myIcon4} alt="icon" className="h-7 w-7 object-contain" />
                </div>

            </div>
        </div>
    );
};

export default TopBar;
