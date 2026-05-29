import React from 'react';

interface CheckboxDescuentoProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
}

export const CheckboxDescuento: React.FC<CheckboxDescuentoProps> = ({
  checked,
  onChange,
  label = "Aplicar Descuento",
  description = "Activar descuento en el pago actual"
}) => {
  return (
    <div 
      onClick={() => onChange(!checked)}
      className={`p-4 rounded-xl cursor-pointer border-2 transition-all flex items-center justify-between ${
        checked 
          ? 'border-primary bg-primary/5' 
          : 'border-outline-variant/20 hover:border-primary/50'
      }`}
    >
      <div className="flex flex-col text-left">
        <span className={`font-bold ${checked ? 'text-primary' : 'text-gray-700'}`}>{label}</span>
        {description && <span className="text-xs text-neutral-500 mt-0.5">{description}</span>}
      </div>
      <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
        checked ? 'border-primary bg-primary text-white' : 'border-outline-variant/40 bg-white'
      }`}>
        {checked && (
          <span className="material-symbols-outlined text-sm font-bold">check</span>
        )}
      </div>
    </div>
  );
};
