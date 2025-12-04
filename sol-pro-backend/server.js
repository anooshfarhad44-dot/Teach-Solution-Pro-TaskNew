import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';

import staffRouter from './routes/staffRoutes.js';
import hotelRoomsRouter from './routes/hotelRoomsRoutes.js';
import appointmentRouter from './routes/appointmentRoutes.js';

import { seedStaffData } from './controllers/staffController.js';
import { seedHotelRoomData } from './controllers/hotelRoomsController.js';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 5000;

app.use(express.json());
app.use(cors());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

connectDB().then(() => {
    console.log('MongoDB connected');

    seedStaffData();
    seedHotelRoomData();
});


app.use("/api/staff", staffRouter);
app.use("/api/rooms", hotelRoomsRouter);   
app.use("/api/appointment", appointmentRouter);


app.get("/", (req, res) => {
    res.send("API Working");
});


app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
