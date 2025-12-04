import React from "react";
import { ArrowRight } from "lucide-react";
import roomImg from "./../../assets/roomImage.jpg";

const AppointmentSidebar: React.FC = () => {
  return (
    <div className="rounded-2xl shadow-xl bg-[#1C8F60] text-white overflow-hidden w-full max-w-sm h-[66%] flex flex-col">

      <div className="relative h-1/2 w-full p-6 bg-[#1C8F60] rounded-t-2xl">
        
        <div className="relative w-full h-full overflow-hidden rounded-xl">
          <img
            src={roomImg}
            alt="Room"
            className="w-full h-full object-cover rounded-xl"
          />

          <div
            className="absolute top-0 left-0
                       w-[170%] h-40
                       bg-[#E5C465]
                       rotate-[-28deg]
                       -translate-x-48
                       -translate-y-24
                       z-20">
          </div>
        </div>

      </div>

      <div className="h-1/2 flex flex-col items-center justify-center text-center px-6 -mt-6">
        <h2 className="text-2xl font-bold mb-5">(+1) 987 654 3210</h2>

        <p className="text-white/90 text-sm mb-2">Mon-Fri: 7:00 am - 9:00 pm</p>
        <p className="text-white/75 text-sm mb-6">24/7 Service Available</p>

        <button className="bg-[#E5C465] text-gray-900 px-6 py-3 rounded-lg flex items-center gap-2">
          Call Us Now
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default AppointmentSidebar;
