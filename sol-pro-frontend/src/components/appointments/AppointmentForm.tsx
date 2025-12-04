import React from "react";
import FormInput from "./form/FormInput";
import FormSelect from "./form/FormSelect";
import DateInput from "./form/DateInput";

import { ArrowRight } from "lucide-react";
import type { AppointmentData } from "./types/appointment.types";

interface FormProps {
  formData: AppointmentData;
  loading: boolean;
  handleChange: (e: any) => void;
  handleSubmit: () => void;
}

const typeOptions = ["Standard Booking", "Event Hosting", "Conference"];
const roomOptions = ["King Suite", "Double Room", "Executive Villa"];

const AppointmentForm: React.FC<FormProps> = ({
  formData,
  loading,
  handleChange,
  handleSubmit,
}) => {
  return (
    <div className="p-6 md:p-10 rounded-xl shadow-lg bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormInput label="First Name" placeholder="First Name" type="text" name="firstName" value={formData.firstName} onChange={handleChange} colSpan="col-span-1" />
        <FormInput label="Last Name" placeholder="Last Name" type="text" name="lastName" value={formData.lastName} onChange={handleChange} colSpan="col-span-1" />
        <FormInput label="Email" placeholder="info@domain.com" type="email" name="email" value={formData.email} onChange={handleChange} colSpan="col-span-1" />
        <FormInput label="Phone" placeholder="Phone Number" type="tel" name="phone" value={formData.phone} onChange={handleChange} colSpan="col-span-1" />

        <FormSelect label="Type" name="type" value={formData.type} options={typeOptions} onChange={handleChange} />
        <FormSelect label="Room" name="room" value={formData.room} options={roomOptions} onChange={handleChange} />

        <DateInput label="Check In" name="checkIn" value={formData.checkIn} onChange={handleChange} />
        <DateInput label="Check Out" name="checkOut" value={formData.checkOut} onChange={handleChange} />

        <FormInput label="Message" placeholder="Your message" type="textarea" name="message" value={formData.message} onChange={handleChange} colSpan="col-span-2" />
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className={`mt-6 flex items-center justify-center px-8 py-3 font-semibold text-white rounded-lg transition-all shadow-md ${
          loading ? "bg-gray-400" : "bg-[#1F8F6A]"
        }`}
      >
        {loading ? "Booking..." : "Book Appointment"}
        {!loading && <ArrowRight size={18} className="ml-2" />}
      </button>
    </div>
  );
};

export default AppointmentForm;
