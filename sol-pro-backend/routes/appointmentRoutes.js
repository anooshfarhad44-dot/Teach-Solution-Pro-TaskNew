import express from "express";
import { addAppointment, getAppointments } from "../controllers/appointmentController.js";

const appointmentRouter = express.Router();

appointmentRouter.post("/add", addAppointment);
appointmentRouter.get("/all", getAppointments);

export default appointmentRouter;
 
