import React from 'react';

export interface PaymentMethodOption {
  id: string;
  name: string;
}

const DEFAULT_METHODS: PaymentMethodOption[] = [
  { id: 'Cash', name: 'Efectivo' },
  { id: 'Transfer', name: 'Transferencia' }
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
  label = "3. Método de Pago"
}) => {
  return (
    <div>
      {label && <label className="text-sm font-bold text-gray-700 mb-2 block">{label}</label>}
      <div className="flex gap-4">
        {methods.map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => onChange(method.id)}
            className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${
              selectedMethod === method.id 
                ? 'border-primary bg-primary/5 text-primary' 
                : 'border-outline-variant/20 hover:border-primary/50'
            }`}
          >
            {method.name}
          </button>
        ))}
      </div>
    </div>
  );
};
