import React from 'react';

interface SelectFieldProps {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  error?: string; // Para validaciones de membresía o roles
}

export const SelectField = ({ 
  label, 
  name, 
  options, 
  value, 
  onChange, 
  error 
}: SelectFieldProps) => {
  return (
    <div className="flex flex-col gap-1 mb-4 text-left">
      <label htmlFor={name} className="text-sm font-semibold text-gray-700">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`px-4 py-2 border rounded-lg bg-white text-black w-full focus:outline-none focus:ring-2 transition-all ${
          error 
            ? "border-red-500 focus:ring-red-200" 
            : "border-gray-300 focus:ring-blue-500"
        }`}
      >
        {/* Opción por defecto o placeholder */}
        <option value="" disabled>Seleccione una opción</option>
        
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
    </div>
  );
};