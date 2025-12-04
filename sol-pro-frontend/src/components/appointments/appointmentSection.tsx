import React from "react";
import AppointmentForm from "./AppointmentForm";
import AppointmentSidebar from "./AppointmentSidebar";
import type { AppointmentData } from "./types/appointment.types";
import { bookAppointment } from "../../services/appointmentService";
import toast from "react-hot-toast";

const AppointmentSection: React.FC = () => {
  const [formData, setFormData] = React.useState<AppointmentData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    type: "",
    room: "",
    checkIn: "",
    checkOut: "",
    message: "",
  });

  const [loading, setLoading] = React.useState(false);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const res = await bookAppointment(formData);
      setLoading(false);

      if (res.success) {
        toast.success("Appointment Booked Successfully! 🎉");

        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          type: "",
          room: "",
          checkIn: "",
          checkOut: "",
          message: "",
        });
      } else {
        toast.error(res.message || "Booking Failed. Try Again!");
      }
    } catch (err) {
      setLoading(false);
      toast.error("Something went wrong. Please try again!");
    }
  };

  return (
    <div className="py-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-7xl mx-auto px-4">
        <div className="lg:col-span-2">
          <AppointmentForm
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            loading={loading}
          />
        </div>

        <AppointmentSidebar />
      </div>
    </div>
  );
};

export default AppointmentSection;
