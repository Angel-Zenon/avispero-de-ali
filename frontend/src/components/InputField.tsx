import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  error?: string;
  icon?: string;
}

export const InputField = ({
  label,
  name,
  error,
  icon,
  className = "",
  ...props
}: InputFieldProps) => {
  return (
    <div className="flex flex-col gap-1 mb-4 text-left">
      <label htmlFor={name} className="text-sm font-semibold text-gray-700">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
            {icon}
          </span>
        )}
        <input
          id={name}
          name={name}
          {...props}
          // Cambio dinámico de borde si hay error
          className={`py-2 border rounded-lg focus:outline-none focus:ring-2 w-full text-black transition-all ${
            icon ? "pl-10 pr-4" : "px-4"
          } ${error
              ? "border-red-500 focus:ring-red-200"
              : "border-gray-300 focus:ring-blue-500"
            } ${className}`}
        />
      </div>
      {/* Mensaje de error pequeño debajo del input */}
      {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
    </div>
  );
};