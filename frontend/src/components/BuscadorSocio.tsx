import React from 'react';

interface BuscadorSocioProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

export const BuscadorSocio: React.FC<BuscadorSocioProps> = ({
  value,
  onChange,
  placeholder = "ID del socio (máx. 6 números)...",
  label = "1. Id Socio"
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    // Filtrar para permitir únicamente dígitos y un máximo de 6 caracteres
    const filteredValue = rawValue.replace(/\D/g, '').slice(0, 6);
    onChange(filteredValue);
  };

  return (
    <div>
      {label && <label className="text-sm font-bold text-gray-700 mb-2 block">{label}</label>}
      <div className="relative">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
        <input 
          type="text" 
          value={value}
          onChange={handleChange}
          placeholder={placeholder} 
          className="w-full py-3 pl-10 pr-4 bg-surface-container-lowest border rounded-xl outline-none focus:ring-2 focus:ring-primary text-black transition-all" 
        />
      </div>
    </div>
  );
};
