import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Transaction {
  folio: string;
  member: string;
  amount: number;
  concept: string;
  method: string;
  date: string;
}

const MOCK_TRANSACTIONS: Transaction[] = [
  { folio: 'TX-001', member: 'Irving Pérez',    amount: 500.00, concept: 'Mensualidad',  method: 'Efectivo',      date: '06 May 2026 10:30' },
  { folio: 'TX-002', member: 'Maria Gonzalez',  amount: 1500.00, concept: 'Trimestral', method: 'Transferencia', date: '06 May 2026 11:15' },
  { folio: 'TX-003', member: 'Juan Camaney',    amount: 500.00, concept: 'Mensualidad',  method: 'Efectivo',      date: '06 May 2026 12:00' },
];

export const PaymentsDashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = MOCK_TRANSACTIONS.filter(t =>
    t.folio.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.member.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          onClick={() => navigate('/pagos/nuevo')}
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
          <p className="text-4xl font-black text-on-surface mt-2">$2,500.00</p>
          <p className="text-xs text-green-600 font-bold mt-1">3 transacciones</p>
        </div>
      </div>

      {/* Historial */}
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
              {filtered.map((tx) => (
                <tr key={tx.folio} className="hover:bg-surface-container-low transition-colors group">
                  <td className="p-6 text-sm text-neutral-500 font-mono">{tx.folio}</td>
                  <td className="p-6 font-bold text-on-surface">{tx.member}</td>
                  <td className="p-6 text-sm">{tx.concept}</td>
                  <td className="p-6 text-sm">{tx.method}</td>
                  <td className="p-6 font-bold text-on-surface">${tx.amount.toFixed(2)}</td>
                  <td className="p-6 text-sm text-neutral-500">{tx.date}</td>
                  <td className="p-6 text-center">
                    <button
                      onClick={() => navigate('/recibo')}
                      className="bg-surface-variant px-3 py-2 rounded-lg hover:bg-primary hover:text-white transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-2 mx-auto"
                    >
                      <span className="material-symbols-outlined text-sm">print</span> Imprimir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
