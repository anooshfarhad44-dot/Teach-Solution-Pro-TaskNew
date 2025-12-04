import appointmentModel from "../models/appointment.js";

export const addAppointment = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      type,
      room,
      checkIn,
      checkOut,
      message
    } = req.body;

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !type ||
      !room ||
      !checkIn ||
      !checkOut
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const newAppointment = new appointmentModel({
      firstName,
      lastName,
      email,
      phone,
      type,
      room,
      checkIn,
      checkOut,
      message: message || ""
    });

    await newAppointment.save();

    res.json({
      success: true,
      message: "Appointment booked successfully!",
      data: newAppointment,
    });

  } catch (error) {
    console.log("Error adding appointment:", error);
    res.status(500).json({
      success: false,
      message: "Server error while booking appointment",
    });
  }
};


export const getAppointments = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({}).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: appointments
    });
  } catch (error) {
    console.log("Error fetching appointments:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching appointments"
    });
  }
};
