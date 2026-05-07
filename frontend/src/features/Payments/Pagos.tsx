import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Pagos = () => {
  const [plan, setPlan] = useState<'Basic' | 'Pro' | 'Platinum'>('Pro');
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Transfer'>('Transfer');
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto p-8 animate-in fade-in duration-500">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2 font-headline">Membresías y Pago</h1>
        <p className="text-on-surface-variant font-medium">Configura el plan de membresía y procesa la transacción.</p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Membership Selection Section */}
        <div className="xl:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Basic Card */}
            <div 
              onClick={() => setPlan('Basic')}
              className={`bg-surface-container-lowest rounded-xl p-6 transition-all cursor-pointer ${plan === 'Basic' ? 'shadow-xl ring-2 ring-primary-container relative' : 'hover:shadow-lg border-2 border-transparent'}`}
            >
              {plan === 'Basic' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-container text-on-primary-container text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest">
                    Seleccionado
                </div>
              )}
              <div className="flex justify-between items-start mb-4">
                <span className={`${plan === 'Basic' ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container text-on-surface'} px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter`}>Básico</span>
                <span className={`material-symbols-outlined ${plan === 'Basic' ? 'text-primary' : 'text-outline-variant'}`}>fitness_center</span>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-extrabold text-on-surface">$45</span>
                <span className="text-on-surface-variant text-sm tracking-tight">/mes</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className={`flex items-center gap-2 text-sm ${plan === 'Basic' ? 'text-on-surface font-semibold' : 'text-on-surface-variant'}`}>
                  <span className="material-symbols-outlined text-xs text-tertiary" style={plan === 'Basic' ? { fontVariationSettings: "'FILL' 1" } : {}}>check_circle</span> Acceso al área de pesas
                </li>
                <li className={`flex items-center gap-2 text-sm ${plan === 'Basic' ? 'text-on-surface font-semibold' : 'text-on-surface-variant'}`}>
                  <span className="material-symbols-outlined text-xs text-tertiary" style={plan === 'Basic' ? { fontVariationSettings: "'FILL' 1" } : {}}>check_circle</span> Casilleros
                </li>
                <li className="flex items-center gap-2 text-sm text-outline-variant opacity-50">
                  <span className="material-symbols-outlined text-xs">cancel</span> Sin clases grupales
                </li>
              </ul>
              <div className={`w-full h-1 rounded-full overflow-hidden ${plan === 'Basic' ? 'bg-primary-container' : 'bg-surface-container-high'}`}></div>
            </div>

            {/* Pro Card */}
            <div 
              onClick={() => setPlan('Pro')}
              className={`bg-surface-container-lowest rounded-xl p-6 transition-all cursor-pointer ${plan === 'Pro' ? 'shadow-xl ring-2 ring-primary-container relative' : 'hover:shadow-lg border-2 border-transparent'}`}
            >
              {plan === 'Pro' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-container text-on-primary-container text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest">
                    Seleccionado
                </div>
              )}
              <div className="flex justify-between items-start mb-4">
                <span className={`${plan === 'Pro' ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container text-on-surface'} px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter`}>Pro</span>
                <span className={`material-symbols-outlined ${plan === 'Pro' ? 'text-primary' : 'text-outline-variant'}`}>bolt</span>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-extrabold text-on-surface">$75</span>
                <span className="text-on-surface-variant text-sm tracking-tight">/mes</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className={`flex items-center gap-2 text-sm ${plan === 'Pro' ? 'text-on-surface font-semibold' : 'text-on-surface-variant'}`}>
                  <span className="material-symbols-outlined text-xs text-tertiary" style={plan === 'Pro' ? { fontVariationSettings: "'FILL' 1" } : {}}>check_circle</span> Todo lo del plan Básico
                </li>
                <li className={`flex items-center gap-2 text-sm ${plan === 'Pro' ? 'text-on-surface font-semibold' : 'text-on-surface-variant'}`}>
                  <span className="material-symbols-outlined text-xs text-tertiary" style={plan === 'Pro' ? { fontVariationSettings: "'FILL' 1" } : {}}>check_circle</span> Clases grupales
                </li>
                <li className={`flex items-center gap-2 text-sm ${plan === 'Pro' ? 'text-on-surface font-semibold' : 'text-on-surface-variant'}`}>
                  <span className="material-symbols-outlined text-xs text-tertiary" style={plan === 'Pro' ? { fontVariationSettings: "'FILL' 1" } : {}}>check_circle</span> Pases de invitado (2/mes)
                </li>
              </ul>
              <div className={`w-full h-1 rounded-full ${plan === 'Pro' ? 'bg-primary-container' : 'bg-surface-container-high'}`}></div>
            </div>

            {/* Platinum Card */}
            <div 
              onClick={() => setPlan('Platinum')}
              className={`bg-surface-container-lowest rounded-xl p-6 transition-all cursor-pointer ${plan === 'Platinum' ? 'shadow-xl ring-2 ring-primary-container relative' : 'hover:shadow-lg border-2 border-transparent'}`}
            >
              {plan === 'Platinum' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-container text-on-primary-container text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest">
                    Seleccionado
                </div>
              )}
              <div className="flex justify-between items-start mb-4">
                <span className={`${plan === 'Platinum' ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-on-surface'} px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter`}>Platinum</span>
                <span className={`material-symbols-outlined ${plan === 'Platinum' ? 'text-primary' : 'text-outline-variant'}`}>diamond</span>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-extrabold text-on-surface">$120</span>
                <span className="text-on-surface-variant text-sm tracking-tight">/mes</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className={`flex items-center gap-2 text-sm ${plan === 'Platinum' ? 'text-on-surface font-semibold' : 'text-on-surface-variant'}`}>
                  <span className="material-symbols-outlined text-xs text-tertiary" style={plan === 'Platinum' ? { fontVariationSettings: "'FILL' 1" } : {}}>check_circle</span> Acceso VIP 24/7
                </li>
                <li className={`flex items-center gap-2 text-sm ${plan === 'Platinum' ? 'text-on-surface font-semibold' : 'text-on-surface-variant'}`}>
                  <span className="material-symbols-outlined text-xs text-tertiary" style={plan === 'Platinum' ? { fontVariationSettings: "'FILL' 1" } : {}}>check_circle</span> Entrenador personal (2/sem)
                </li>
                <li className={`flex items-center gap-2 text-sm ${plan === 'Platinum' ? 'text-on-surface font-semibold' : 'text-on-surface-variant'}`}>
                  <span className="material-symbols-outlined text-xs text-tertiary" style={plan === 'Platinum' ? { fontVariationSettings: "'FILL' 1" } : {}}>check_circle</span> Spa y Recuperación
                </li>
              </ul>
              <div className={`w-full h-1 rounded-full overflow-hidden ${plan === 'Platinum' ? 'bg-primary-container' : 'bg-surface-container-high'}`}></div>
            </div>

          </div>

          {/* Payment Method Toggle */}
          <div className="bg-surface-container rounded-xl p-1 flex items-center max-w-md">
            <button 
              onClick={() => setPaymentMethod('Cash')}
              className={`flex-1 flex items-center justify-center gap-3 py-3 px-6 rounded-lg font-bold transition-all ${paymentMethod === 'Cash' ? 'bg-surface-container-lowest text-on-surface shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
            >
              <span className={`material-symbols-outlined ${paymentMethod === 'Cash' ? 'text-primary' : ''}`}>payments</span>
              Efectivo
            </button>
            <button 
              onClick={() => setPaymentMethod('Transfer')}
              className={`flex-1 flex items-center justify-center gap-3 py-3 px-6 rounded-lg font-bold transition-all ${paymentMethod === 'Transfer' ? 'bg-surface-container-lowest text-on-surface shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
            >
              <span className={`material-symbols-outlined ${paymentMethod === 'Transfer' ? 'text-primary' : ''}`}>account_balance</span>
              Transferencia
            </button>
          </div>

          {/* Transfer Details (Contextual) */}
          {paymentMethod === 'Transfer' && (
            <div className="bg-surface-container-lowest rounded-xl p-8 border-l-4 border-primary shadow-sm animate-in fade-in slide-in-from-top-4 duration-300">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">info</span>
                Datos Bancarios
              </h3>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-xs uppercase font-black tracking-widest text-outline-variant mb-1">Titular</p>
                  <p className="font-bold text-on-surface">IronCore Wellness Group LLC</p>
                </div>
                <div>
                  <p className="text-xs uppercase font-black tracking-widest text-outline-variant mb-1">Cuenta</p>
                  <p className="font-bold text-on-surface">0042 1198 2234 9012</p>
                </div>
                <div>
                  <p className="text-xs uppercase font-black tracking-widest text-outline-variant mb-1">Banco</p>
                  <p className="font-bold text-on-surface">Metropolitan Gym Capital</p>
                </div>
                <div>
                  <p className="text-xs uppercase font-black tracking-widest text-outline-variant mb-1">CLABE</p>
                  <p className="font-bold text-on-surface">002130004211982234</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Summary & Confirmation Sidebar */}
        <div className="xl:col-span-4 sticky top-24">
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
            <h2 className="text-2xl font-black mb-8 relative z-10 font-headline">Resumen</h2>
            
            <div className="space-y-4 mb-10 relative z-10">
              <div className="flex justify-between items-center text-on-surface-variant font-medium">
                <span>Membresía {plan}</span>
                <span className="text-on-surface">${plan === 'Basic' ? '45.00' : plan === 'Pro' ? '75.00' : '120.00'}</span>
              </div>
              <div className="flex justify-between items-center text-on-surface-variant font-medium">
                <span>Inscripción</span>
                <span className="text-on-surface">$20.00</span>
              </div>
              <div className="flex justify-between items-center text-on-surface-variant font-medium">
                <span>Llave de Acceso</span>
                <span className="text-on-surface">$15.00</span>
              </div>
              
              <div className="pt-4 border-t border-surface-container-high">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">Total a Pagar</span>
                  <div className="text-right">
                    <p className="text-3xl font-black text-on-surface">
                      ${plan === 'Basic' ? '80.00' : plan === 'Pro' ? '110.00' : '155.00'}
                    </p>
                    <p className="text-[10px] font-bold text-tertiary uppercase tracking-tighter">Impuestos incluidos</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <button 
                onClick={() => navigate('/recibo')}
                className="w-full bg-primary-container text-on-primary-container py-5 rounded-xl font-black text-lg flex items-center justify-center gap-3 transition-all transform hover:bg-primary-fixed-dim hover:-translate-y-1 active:scale-95 shadow-[0_10px_20px_rgba(255,215,9,0.2)]"
              >
                Confirmar Pago
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button className="w-full py-4 text-outline font-bold text-sm hover:text-on-surface transition-colors">
                Cancelar Registro
              </button>
            </div>
            
            <div className="mt-8 flex items-center gap-4 p-4 bg-surface-container-low rounded-xl">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
              </div>
              <div>
                <p className="text-xs font-bold text-on-surface">Transacción Segura</p>
                <p className="text-[10px] text-on-surface-variant">Encriptado por KineticCore Sec</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Check-in Badge */}
      <div className="fixed bottom-8 right-8 z-50">
        <div className="bg-surface-container-lowest/80 backdrop-blur-xl p-4 rounded-xl shadow-2xl border border-white/20 flex items-center gap-4">
          <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></div>
          <p className="text-xs font-black uppercase tracking-widest text-on-surface">Recepción Activa</p>
          <div className="h-8 w-px bg-surface-container-high"></div>
          <button className="material-symbols-outlined text-primary hover:scale-110 transition-transform">qr_code_2</button>
        </div>
      </div>
    </div>
  );
};
