import React from 'react';

export interface PaymentMethodOption {
  id: string;
  name: string;
  description: string;
  icon: string;
}

const DEFAULT_METHODS: PaymentMethodOption[] = [
  { id: 'Cash',     name: 'Efectivo',       description: 'Pago en mano al recepcionista',   icon: 'payments'         },
  { id: 'Transfer', name: 'Transferencia',  description: 'Depósito o transferencia bancaria', icon: 'account_balance'  },
];

interface MetodoPagoProps {
  selectedMethod: string;
  onChange: (methodId: string) => void;
  methods?: PaymentMethodOption[];
  label?: string;
}

export const MetodoPago: React.FC<MetodoPagoProps> = ({
  selectedMethod,
  onChange,
  methods = DEFAULT_METHODS,
  label = "3. Método de Pago",
}) => {
  return (
    <div>
      {label && (
        <label className="text-sm font-bold text-gray-700 mb-3 block">{label}</label>
      )}
      <div className="grid grid-cols-2 gap-4">
        {methods.map((method) => {
          const selected = selectedMethod === method.id;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onChange(method.id)}
              className={`relative flex flex-col items-center gap-3 p-6 rounded-2xl border-2 font-bold transition-all text-center cursor-pointer
                ${selected
                  ? 'border-primary bg-primary/5 shadow-md shadow-primary/10'
                  : 'border-outline-variant/20 bg-white hover:border-primary/40 hover:bg-surface-container-lowest'
                }`}
            >
              {selected && (
                <span className="absolute top-3 right-3 material-symbols-outlined text-primary text-base">check_circle</span>
              )}
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all
                ${selected ? 'bg-primary text-white' : 'bg-surface-container-low text-gray-400'}`}>
                <span className="material-symbols-outlined text-3xl">{method.icon}</span>
              </div>
              <div>
                <p className={`font-black text-base ${selected ? 'text-primary' : 'text-on-surface'}`}>
                  {method.name}
                </p>
                <p className="text-xs text-neutral-400 font-normal mt-0.5">{method.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
