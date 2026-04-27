import React from 'react';

interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  error?: string; // Prop nueva para mostrar mensajes de error
}

export const InputField = ({ 
  label, 
  name, 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  required = false,
  error 
}: InputFieldProps) => {
  return (
    <div className="flex flex-col gap-1 mb-4 text-left">
      <label htmlFor={name} className="text-sm font-semibold text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        // Cambio dinámico de borde si hay error
        className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 w-full text-black transition-all ${
          error 
            ? "border-red-500 focus:ring-red-200" 
            : "border-gray-300 focus:ring-blue-500"
        }`}
      />
      {/* Mensaje de error pequeño debajo del input */}
      {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
    </div>
  );
};