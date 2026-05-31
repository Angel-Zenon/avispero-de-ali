import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BuscadorSocio } from '../../components/BuscadorSocio';
import { PlanesReciclados } from '../../components/PlanesReciclados';
import { MetodoPago } from '../../components/MetodoPago';
import { CheckboxDescuento } from '../../components/CheckboxDescuento';
import { InputDescuento } from '../../components/InputDescuento';

const PLANES_MEMBRESIA = [
  { id: 'mensual',    name: 'Mensual',    price: 500  },
  { id: 'trimestral', name: 'Trimestral', price: 1500 },
  { id: 'anual',      name: 'Anual',      price: 5500 },
];

export const NuevoPago = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [socioSearch, setSocioSearch] = useState('');
  const [plan, setPlan] = useState('mensual');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [applyDiscount, setApplyDiscount] = useState(false);
  const [discountValue, setDiscountValue] = useState(0.1);

  useEffect(() => {
    if (location.state?.socioId) {
      setSocioSearch(String(location.state.socioId));
    }
  }, [location]);

  const precioBase = PLANES_MEMBRESIA.find(p => p.id === plan)?.price ?? 0;
  const total = applyDiscount ? precioBase * (1 - discountValue) : precioBase;

  return (
    <div className="min-h-screen bg-surface-lowest animate-in fade-in duration-500">

      {/* Header de página */}
      <div className="bg-white border-b border-outline-variant/10 px-8 py-5 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
        <button
          onClick={() => navigate('/pagos')}
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-all text-neutral-400 hover:text-on-surface"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-xl">point_of_sale</span>
          </div>
          <div>
            <h1 className="text-xl font-black font-headline text-on-surface leading-tight">Procesar Nuevo Cobro</h1>
            <p className="text-xs text-neutral-400 font-medium">Primera mensualidad del socio</p>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="max-w-3xl mx-auto px-6 py-8 space-y-8 pb-36">

        {/* Sección 1 */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center">1</span>
            <h2 className="font-bold text-on-surface">Identificar Socio</h2>
          </div>
          <BuscadorSocio value={socioSearch} onChange={setSocioSearch} label="" />
        </section>

        {/* Sección 2 */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center">2</span>
            <h2 className="font-bold text-on-surface">Seleccionar Plan</h2>
          </div>
          <PlanesReciclados
            selectedPlan={plan}
            onChange={setPlan}
            planes={PLANES_MEMBRESIA}
            label=""
          />
        </section>

        {/* Sección 3 */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center">3</span>
            <h2 className="font-bold text-on-surface">Método de Pago</h2>
          </div>
          <MetodoPago
            selectedMethod={paymentMethod}
            onChange={setPaymentMethod}
            label=""
          />
        </section>

        {/* Sección 4 */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-7 h-7 rounded-full bg-neutral-200 text-neutral-500 text-xs font-black flex items-center justify-center">4</span>
            <h2 className="font-bold text-on-surface">Descuento Especial</h2>
            <span className="text-xs text-neutral-400">(opcional)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CheckboxDescuento
              checked={applyDiscount}
              onChange={setApplyDiscount}
              label="Aplicar Descuento"
              description="Activar un porcentaje sobre el cobro"
            />
            {applyDiscount && (
              <InputDescuento
                value={discountValue}
                onChange={setDiscountValue}
                label="Porcentaje de Descuento"
              />
            )}
          </div>
        </section>

      </div>

      {/* Barra inferior fija con resumen y botón */}
      <div className="fixed bottom-0 left-64 right-0 bg-white border-t border-outline-variant/10 shadow-[0_-4px_24px_rgba(0,0,0,0.06)] px-6 py-4 z-20">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-6">

          {/* Resumen */}
          <div className="flex items-center gap-8">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Plan</p>
              <p className="font-bold text-on-surface capitalize">{plan}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Método</p>
              <p className="font-bold text-on-surface">{paymentMethod === 'Cash' ? 'Efectivo' : 'Transferencia'}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Total a cobrar</p>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-black text-on-surface">
                  ${total.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                </p>
                {applyDiscount && (
                  <p className="text-sm text-neutral-400 line-through">
                    ${precioBase.toLocaleString('es-MX')}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Acciones */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => navigate('/pagos')}
              className="px-5 py-2.5 font-bold text-sm text-gray-500 hover:text-gray-800 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={() => navigate('/recibo')}
              className="bg-primary text-on-primary px-8 py-3 rounded-2xl font-black text-sm flex items-center gap-2 hover:opacity-90 shadow-lg shadow-primary/30 transition-all hover:scale-105"
            >
              <span className="material-symbols-outlined text-xl">point_of_sale</span>
              Procesar Pago
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};
