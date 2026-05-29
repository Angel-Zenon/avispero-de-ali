import React from 'react';

interface InputDescuentoProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
  placeholder?: string;
}

export const InputDescuento: React.FC<InputDescuentoProps> = ({
  value,
  onChange,
  label = "Porcentaje de Descuento",
  placeholder = "Ej. 0.2 para 20%"
}) => {
  const percentageDisplay = Math.round(value * 100);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valStr = e.target.value;
    const parsed = parseFloat(valStr);
    if (isNaN(parsed)) {
      onChange(0);
    } else {
      onChange(parsed);
    }
  };

  return (
    <div>
      {label && <label className="text-sm font-bold text-gray-700 mb-2 block">{label}</label>}
      <div className="relative flex items-center">
        <span className="material-symbols-outlined absolute left-3 text-gray-400">percent</span>
        <input 
          type="number" 
          step="0.01"
          min="0"
          max="1"
          value={value === 0 ? '' : value}
          onChange={handleInputChange}
          placeholder={placeholder} 
          className="w-full py-3 pl-10 pr-24 bg-surface-container-lowest border rounded-xl outline-none focus:ring-2 focus:ring-primary text-black transition-all" 
        />
        <div className="absolute right-3 bg-primary/10 text-primary font-black px-2.5 py-1 rounded-lg text-xs pointer-events-none">
          {value ? `${value} = ${percentageDisplay}%` : '0%'}
        </div>
      </div>
    </div>
  );
};
