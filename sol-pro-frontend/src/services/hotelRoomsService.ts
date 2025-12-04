import { HOTEL_ROOMS_API } from "../config/api";

interface HotelRoom {
  _id: string;
  roomType: string;
  beds: number;
  price: number;
  bath: number;
  guests: number;
  roomDescription: string;
  roomImage: string;
}

interface HotelRoomApiResponse {
  success: boolean;
  message?: string;
  data: HotelRoom[];
}

export const getAllHotelRooms = async (): Promise<HotelRoom[]> => {
  try {
    const response = await fetch(HOTEL_ROOMS_API);
    const data: HotelRoomApiResponse = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch hotel rooms");
    }

    const roomsWithFullImageUrl = data.data.map((room) => ({
      ...room,
      roomImage: `${HOTEL_ROOMS_API.replace("/api/rooms", "")}/uploads/roomsImages/${room.roomImage}`,
    }));

    return roomsWithFullImageUrl;
  } catch (error) {
    console.error("Error fetching hotel rooms:", error);
    throw error;
  }
};
