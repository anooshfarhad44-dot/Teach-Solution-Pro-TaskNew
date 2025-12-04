import React from "react";

interface RoomCardProps {
  type: string;
  price: number;
  guests: number;
  beds: number;
  bath: number;
  description: string;
  image: string; 
}

const RoomCard: React.FC<RoomCardProps> = ({
  type,
  price,
  guests,
  beds,
  bath,
  description,
  image,
}) => {
  return (
    <div className="bg-white rounded-2xl mb-5 shadow-lg overflow-hidden flex flex-col max-w-[340px] mx-auto">
      <div className="relative h-56 w-full">
        <img
          src={image}
          alt={type}
          className="w-full h-full object-cover"
        />

        <div className="absolute top-3 left-3 bg-[#1F8F6A] text-white text-xs font-semibold px-3 py-1 rounded-md">
          ${price} / Night
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          {type}
        </h3>

        <div className="flex items-center text-[14px] text-gray-600 space-x-4 mb-4">
          <span className="flex items-center gap-1">👥 {guests} Guests</span>
          <span className="flex items-center gap-1">🛏️ {beds} Beds</span>
          <span className="flex items-center gap-1">🛁 {bath} Bath</span>
        </div>

        <p className="text-gray-600 text-[14px] mb-6">
          {description}
        </p>

        <button className="flex items-center justify-center gap-2 border border-[#1F8F6A] text-[#1F8F6A] px-4 py-2 rounded-lg hover:bg-[#1F8F6A] hover:text-white transition text-sm font-medium mt-auto">
          Read More →
        </button>
      </div>
    </div>
  );
};

export default RoomCard;
