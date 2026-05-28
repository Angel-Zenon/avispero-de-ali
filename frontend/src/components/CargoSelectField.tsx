import React from 'react';
import { useAuth } from '../features/auth/AuthContext';

interface CargoSelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  name: string;
  error?: string;
  icon?: string;
}

export const CargoSelectField = ({
  label,
  name,
  error,
  icon,
  value,
  onChange,
  className = "",
  ...props
}: CargoSelectFieldProps) => {
  const { cargos } = useAuth();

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
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          {...props}
          className={`py-3 border rounded-xl bg-white text-black w-full focus:outline-none focus:ring-2 transition-all ${
            icon ? "pl-10 pr-4" : "px-4"
          } ${error
            ? "border-red-500 focus:ring-red-200"
            : "border-surface-container focus:ring-primary-container"
          } ${className}`}
        >
          <option value="" disabled>Seleccione un cargo...</option>
          {cargos.map((cargo: any) => {
            const isObject = typeof cargo === 'object' && cargo !== null;
            const optionValue = isObject ? cargo.id : cargo; 
            const optionLabel = isObject ? cargo.nombre : cargo;
            const optionKey = isObject ? cargo.id : cargo;
            
            return (
              <option key={optionKey} value={optionValue}>
                {optionLabel}
              </option>
            );
          })}
        </select>
      </div>
      {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
    </div>
  );
};
