import React from 'react';

export interface PlanOption {
  id: string;
  name: string;
  price: number;
}

const DEFAULT_PLANES: PlanOption[] = [
  { id: 'Basic', name: 'Basic', price: 45 },
  { id: 'Pro', name: 'Pro', price: 75 },
  { id: 'Platinum', name: 'Platinum', price: 120 }
];

interface PlanesRecicladosProps {
  selectedPlan: string;
  onChange: (planId: string) => void;
  planes?: PlanOption[];
  label?: string;
}

export const PlanesReciclados: React.FC<PlanesRecicladosProps> = ({
  selectedPlan,
  onChange,
  planes = DEFAULT_PLANES,
  label = "2. Seleccionar Plan"
}) => {
  return (
    <div>
      {label && <label className="text-sm font-bold text-gray-700 mb-2 block">{label}</label>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {planes.map((p) => (
          <div 
            key={p.id}
            onClick={() => onChange(p.id)}
            className={`p-4 rounded-xl cursor-pointer border-2 transition-all ${
              selectedPlan === p.id 
                ? 'border-primary bg-primary/5' 
                : 'border-outline-variant/20 hover:border-primary/50'
            }`}
          >
            <p className="font-bold">{p.name}</p>
            <p className="text-xl font-black">${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
