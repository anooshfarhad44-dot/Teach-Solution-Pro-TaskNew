import React, { useEffect, useState } from "react";
import RoomCard from "./RoomCard";
import { getAllHotelRooms } from "../../services/hotelRoomsService.ts";

const RoomsSection: React.FC = () => {
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await getAllHotelRooms();
        console.log('this is rooms data in log ', res)
        setRooms(res);
      } catch (error) {
        console.error("Error fetching rooms:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  return (
    <section className="bg-[#1F8F6A] py-20">
      <div className="max-w-7xl mx-auto px-24">

        <div className="text-center mb-12">
          <p className="text-white text-xs tracking-widest uppercase font-semibold mb-2 inline-block py-1 px-4 border border-white rounded-full">
            OUR BEST ROOMS
          </p>
          <h2 className="text-4xl font-bold text-white">
            Luxury Rooms and Resort
          </h2>
        </div>

        {loading && (
          <p className="text-center text-white text-lg">Loading rooms...</p>
        )}

        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {rooms.map((room) => (
              <RoomCard
                key={room._id}
                type={room.roomType}
                price={room.price}
                guests={room.guests}
                beds={room.beds}
                bath={room.bath}
                description={room.roomDescription}
                image={room.roomImage}     
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default RoomsSection;
