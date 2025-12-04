import express from "express";
import { getHotelRooms } from "../controllers/hotelRoomsController.js";

const hotelRoomsRouter = express.Router();

hotelRoomsRouter.get("/", getHotelRooms);

export default hotelRoomsRouter;
