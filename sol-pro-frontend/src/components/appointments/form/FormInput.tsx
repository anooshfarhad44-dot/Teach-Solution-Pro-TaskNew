import React from "react";
import type { AppointmentData } from "../types/appointment.types";


interface FormInputProps {
  label: string;
  placeholder: string;
  type: string;
  name: keyof AppointmentData;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  colSpan?: string;
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  placeholder,
  type,
  name,
  value,
  onChange,
  colSpan = "col-span-2",
}) => (
  <div className={colSpan}>
    <label className="block text-sm font-medium mb-1 text-[#98A0A4]">{label}</label>

    {type === "textarea" ? (
      <textarea
        id={name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={4}
        className="w-full p-4 border border-gray-100 bg-gray-50 rounded-lg outline-none text-sm"
      />
    ) : (
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full p-4 border border-gray-100 bg-gray-50 rounded-lg outline-none text-sm"
      />
    )}
  </div>
);

export default FormInput;
