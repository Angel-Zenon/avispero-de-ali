import { useNavigate } from 'react-router-dom';

export const MembersDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8 space-y-8 bg-surface-lowest min-h-screen animate-in fade-in duration-700">
      
      {/* HEADER Y ACCIÓN PRINCIPAL */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="font-headline font-extrabold text-5xl text-on-surface tracking-tight">
            Gestión de Comunidad
          </h1>
          <p className="text-on-surface-variant font-medium mt-2">
            Analiza el rendimiento, antigüedad y fidelidad de los socios.
          </p>
        </div>
        <button 
          onClick={() => navigate('/members/new')}
          className="bg-primary text-on-primary px-8 py-4 rounded-2xl font-black text-xs tracking-widest uppercase shadow-lg hover:scale-105 transition-all flex items-center space-x-3"
        >
          <span className="material-symbols-outlined">person_add</span>
          <span>Agregar Socio</span>
        </button>
      </div>

      {/* TARJETAS DE MÉTRICAS (LO QUE PIDIÓ TU EQUIPO) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-outline-variant/10 shadow-sm">
          <p className="text-[10px] font-black text-neutral-400 tracking-widest uppercase">Más Cumplido (Asistencias)</p>
          <div className="flex items-center mt-4 space-x-4">
            <div className="w-12 h-12 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary">
              <span className="material-symbols-outlined">workspace_premium</span>
            </div>
            <div>
              <p className="text-xl font-bold text-on-surface">Ivan Socio</p>
              <p className="text-xs text-tertiary font-bold">28 asistencias / mes</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-outline-variant/10 shadow-sm">
          <p className="text-[10px] font-black text-neutral-400 tracking-widest uppercase">Mayor Antigüedad</p>
          <div className="flex items-center mt-4 space-x-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">history</span>
            </div>
            <div>
              <p className="text-xl font-bold text-on-surface">Angel Zenon</p>
              <p className="text-xs text-primary font-bold">Registrado hace 2 años</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-outline-variant/10 shadow-sm">
          <p className="text-[10px] font-black text-neutral-400 tracking-widest uppercase">Total Activos</p>
          <p className="text-4xl font-black text-on-surface mt-2">1,240</p>
          <p className="text-xs text-green-600 font-bold mt-1">↑ 12% este mes</p>
        </div>
      </div>

      {/* TABLA DE GESTIÓN */}
      <div className="bg-white rounded-3xl shadow-xl border border-outline-variant/5 overflow-hidden">
        <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
           <input 
            type="text" 
            placeholder="Buscar socio por nombre o ID..." 
            className="bg-surface-container-low px-6 py-3 rounded-full text-sm w-96 outline-none focus:ring-2 ring-primary/20"
           />
           <button className="text-primary font-bold text-sm flex items-center space-x-2">
             <span className="material-symbols-outlined text-sm">filter_list</span>
             <span>Filtrar Lista</span>
           </button>
        </div>
        
        <table className="w-full text-left">
          <thead className="bg-surface-container-lowest">
            <tr>
              <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Socio</th>
              <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">ID</th>
              <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Antigüedad</th>
              <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Cumplimiento</th>
              <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/5">
            <tr className="hover:bg-surface-container-low transition-colors">
              <td className="p-6 flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-slate-200"></div>
                <p className="font-bold text-on-surface">Irving Pérez</p>
              </td>
              <td className="p-6 text-sm text-neutral-500 font-mono">#99281-A</td>
              <td className="p-6 text-sm">18 meses</td>
              <td className="p-6">
                <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-tertiary h-full w-[95%]"></div>
                </div>
                <p className="text-[9px] font-bold text-tertiary mt-1">95% ASISTENCIA</p>
              </td>
              <td className="p-6">
                <button className="bg-surface-variant p-2 rounded-lg hover:bg-primary hover:text-white transition-all">
                  <span className="material-symbols-outlined text-sm">edit</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};