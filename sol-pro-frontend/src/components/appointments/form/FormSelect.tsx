import React from "react";
import { ChevronDown } from "lucide-react";
import type { AppointmentData } from "../types/appointment.types";


interface FormSelectProps {
  label: string;
  name: keyof AppointmentData;
  options: string[];
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const FormSelect: React.FC<FormSelectProps> = ({ label, name, value, options, onChange }) => (
  <div className="relative">
    <label className="block text-sm font-medium mb-1 text-[#98A0A4]">{label}</label>
    <select
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full p-4 border border-gray-100 bg-gray-50 rounded-lg appearance-none text-sm"
    >
      <option value="" disabled>Select {label}</option>
      {options.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
    <ChevronDown size={18} className="absolute right-4 top-10 text-gray-500 pointer-events-none" />
  </div>
);

export default FormSelect;
