import express from "express";
import { getStaff } from "../controllers/staffController.js";

const staffRouter = express.Router();

staffRouter.get("/", getStaff);

export default staffRouter;
