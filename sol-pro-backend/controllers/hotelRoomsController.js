import hotelRoomModel from "../models/hotelRoomsModel.js";


// Auto-seed room data
export const seedHotelRoomData = async () => {
  try {
    const count = await hotelRoomModel.countDocuments();

    if (count === 0) {
      await hotelRoomModel.insertMany([
        {
          roomType: "Deluxe Suite",
          beds: 2,
          price: 180,
          bath: 1,
          guests: 4,
          roomDescription: "A luxurious suite with stunning views and premium amenities.",
          roomImage: "room1.jpg"
        },
        {
          roomType: "Family Room",
          beds: 3,
          price: 150,
          bath: 2,
          guests: 6,
          roomDescription: "Spacious room ideal for families, includes multiple beds and a lounge.",
          roomImage: "room2.jpg"
        },
        {
          roomType: "Single Standard",
          beds: 1,
          price: 80,
          bath: 1,
          guests: 1,
          roomDescription: "Perfect for solo travelers. Cozy and budget-friendly.",
          roomImage: "room3.jpg"
        }
      ]);

      console.log("Default hotel rooms seeded successfully!");
    } else {
      console.log("Hotel rooms already exist — skipping seeding.");
    }

  } catch (error) {
    console.log("Error seeding room data:", error);
  }
};



// GET all hotel rooms
export const getHotelRooms = async (req, res) => {
  try {
    const rooms = await hotelRoomModel.find({});
    res.json({ success: true, data: rooms });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Error fetching rooms" });
  }
};
