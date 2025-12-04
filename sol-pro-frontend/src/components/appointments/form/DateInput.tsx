import React from "react";
import { Calendar } from "lucide-react";
import type { AppointmentData } from "../types/appointment.types";


interface DateInputProps {
  label: string;
  name: keyof AppointmentData;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const DateInput: React.FC<DateInputProps> = ({ label, name, value, onChange }) => (
  <div className="relative">
    <label className="block text-sm font-medium mb-1 text-[#98A0A4]">{label}</label>
    <input
      id={name}
      name={name}
      type="date"
      value={value}
      onChange={onChange}
      className="w-full p-4 border border-gray-100 bg-gray-50 rounded-lg text-sm"
    />
    <Calendar size={18} className="absolute right-4 top-10 text-gray-500 pointer-events-none" />
  </div>
);

export default DateInput;
