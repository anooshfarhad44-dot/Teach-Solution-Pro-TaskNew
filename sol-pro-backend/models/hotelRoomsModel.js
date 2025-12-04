import mongoose from "mongoose";

const hotelRoomSchema = new mongoose.Schema({
  roomType: {
    type: String,
    required: true
  },
  beds: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  bath: {
    type: Number,
    required: true
  },
  guests: {
    type: Number,
    required: true
  },
  roomDescription: {
    type: String,
    required: true
  },
  roomImage: {
    type: String,
    required: true
  }
});

const hotelRoomModel =
  mongoose.models.hotelRoom || mongoose.model("hotelRoom", hotelRoomSchema);

export default hotelRoomModel;
