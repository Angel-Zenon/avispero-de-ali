import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface Transaction {
  folio: string;
  member: string;
  amount: number;
  concept: string;
  method: string;
  date: string;
}

const MOCK_TRANSACTIONS: Transaction[] = [
  { folio: 'TX-001', member: 'Irving Pérez', amount: 75.00, concept: 'Mensualidad Pro', method: 'Efectivo', date: '06 May 2026 10:30' },
  { folio: 'TX-002', member: 'Maria Gonzalez', amount: 45.00, concept: 'Mensualidad Básica', method: 'Tarjeta', date: '06 May 2026 11:15' },
  { folio: 'TX-003', member: 'Juan Camaney', amount: 20.00, concept: 'Visita', method: 'Efectivo', date: '06 May 2026 12:00' },
];

export const PaymentsDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [socioSearch, setSocioSearch] = useState('');
  
  // Modal state
  const [plan, setPlan] = useState<'Basic' | 'Pro' | 'Platinum'>('Pro');
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Transfer'>('Transfer');

  useEffect(() => {
    if (location.state?.autoOpenModal && location.state?.socioId) {
      setIsModalOpen(true);
      setSocioSearch(String(location.state.socioId));
      
      // Limpiamos el estado de navegación para evitar reaperturas al recargar la página
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <div className="p-8 space-y-8 bg-surface-lowest min-h-screen animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="font-headline font-extrabold text-5xl text-on-surface tracking-tight">
            Pagos y Finanzas
          </h1>
          <p className="text-on-surface-variant font-medium mt-2">
            Gestiona cobros y consulta el historial de transacciones.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-on-primary px-8 py-4 rounded-2xl font-black text-xs tracking-widest uppercase shadow-lg hover:scale-105 transition-all flex items-center space-x-3"
        >
          <span className="material-symbols-outlined">point_of_sale</span>
          <span>Nuevo Pago</span>
        </button>
      </div>

      {/* Resumen de Caja */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-outline-variant/10 shadow-sm">
          <p className="text-[10px] font-black text-neutral-400 tracking-widest uppercase">Total Recaudado Hoy</p>
          <p className="text-4xl font-black text-on-surface mt-2">$140.00</p>
          <p className="text-xs text-green-600 font-bold mt-1">3 transacciones</p>
        </div>
      </div>

      {/* Historial de Transacciones */}
      <div className="bg-white rounded-3xl shadow-xl border border-outline-variant/5 overflow-hidden flex flex-col min-h-[400px]">
        <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-lowest/50">
          <div className="relative flex-1 min-w-[250px] max-w-md">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por folio o socio..."
              className="w-full bg-surface-container-low pl-12 pr-6 py-3 rounded-full text-sm outline-none focus:ring-2 ring-primary/20 transition-all border border-transparent focus:border-primary/20"
            />
          </div>
        </div>

        <div className="flex-1 overflow-x-auto relative">
          <table className="w-full text-left min-w-[800px]">
            <thead className="bg-surface-container-lowest sticky top-0">
              <tr>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Folio</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Socio</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Concepto</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Método</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Monto</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Fecha</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              {MOCK_TRANSACTIONS.filter(t => t.folio.includes(searchQuery) || t.member.toLowerCase().includes(searchQuery.toLowerCase())).map((tx) => (
                <tr key={tx.folio} className="hover:bg-surface-container-low transition-colors group">
                  <td className="p-6 text-sm text-neutral-500 font-mono">{tx.folio}</td>
                  <td className="p-6 font-bold text-on-surface">{tx.member}</td>
                  <td className="p-6 text-sm">{tx.concept}</td>
                  <td className="p-6 text-sm">{tx.method}</td>
                  <td className="p-6 font-bold text-on-surface">${tx.amount.toFixed(2)}</td>
                  <td className="p-6 text-sm text-neutral-500">{tx.date}</td>
                  <td className="p-6 text-center">
                    <button onClick={() => navigate('/recibo')} className="bg-surface-variant px-3 py-2 rounded-lg hover:bg-primary hover:text-white transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-2 mx-auto">
                      <span className="material-symbols-outlined text-sm">print</span> Imprimir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Nuevo Pago */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95">
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
              <h2 className="text-2xl font-bold font-headline">Procesar Nuevo Cobro</h2>
              <button onClick={() => setIsModalOpen(false)} className="material-symbols-outlined text-neutral-400 hover:text-on-surface transition-colors p-2 rounded-full hover:bg-surface-container-low">close</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {/* Buscador de Socio */}
              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block">1. Id Socio</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                  <input 
                    type="text" 
                    value={socioSearch}
                    onChange={(e) => setSocioSearch(e.target.value)}
                    placeholder="ID o Nombre del socio..." 
                    className="w-full py-3 pl-10 pr-4 bg-surface-container-lowest border rounded-xl outline-none focus:ring-2 focus:ring-primary" 
                  />
                </div>
              </div>

              {/* Planes Reciclados */}
              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block">2. Seleccionar Plan</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {['Basic', 'Pro', 'Platinum'].map((p) => (
                    <div 
                      key={p}
                      onClick={() => setPlan(p as any)}
                      className={`p-4 rounded-xl cursor-pointer border-2 transition-all ${plan === p ? 'border-primary bg-primary/5' : 'border-outline-variant/20 hover:border-primary/50'}`}
                    >
                      <p className="font-bold">{p}</p>
                      <p className="text-xl font-black">${p === 'Basic' ? '45' : p === 'Pro' ? '75' : '120'}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Método de Pago */}
              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block">3. Método de Pago</label>
                <div className="flex gap-4">
                   <button 
                    onClick={() => setPaymentMethod('Cash')}
                    className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${paymentMethod === 'Cash' ? 'border-primary bg-primary/5 text-primary' : 'border-outline-variant/20 hover:border-primary/50'}`}
                   >
                     Efectivo
                   </button>
                   <button 
                    onClick={() => setPaymentMethod('Transfer')}
                    className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${paymentMethod === 'Transfer' ? 'border-primary bg-primary/5 text-primary' : 'border-outline-variant/20 hover:border-primary/50'}`}
                   >
                     Transferencia
                   </button>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-outline-variant/10 bg-surface-lowest flex justify-end gap-4">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-bold text-gray-500 hover:text-gray-800 transition-colors">Cancelar</button>
              <button onClick={() => { setIsModalOpen(false); navigate('/recibo'); }} className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90">
                <span className="material-symbols-outlined">payments</span>
                Procesar Pago
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
