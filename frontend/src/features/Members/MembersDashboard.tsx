import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type {  Cliente } from './membersService';
import  {  getClientes } from './membersService';

type MemberStatus = 'Activo' | 'Inactivo' | 'Por Vencer';
type PlanType = 'Todos' | 'Básico' | 'Premium' | 'VIP';
type StatusFilterType = 'Todos' | MemberStatus;


interface Member {
  id: string;
  name: string;
  status: MemberStatus;
  plan: string;
  antiguedad: string;
  cumplimiento: number;
}

const STATUS_OPTIONS = [
  { label: 'Todos los Estados', value: 'Todos' },
  { label: 'Activos', value: 'Activo' },
  { label: 'Por Vencer (3 días)', value: 'Por Vencer' },
  { label: 'Inactivos', value: 'Inactivo' },
];

const PLAN_OPTIONS = [
  { label: 'Todos los Planes', value: 'Todos' },
  { label: 'Básico', value: 'Básico' },
  { label: 'Premium', value: 'Premium' },
  { label: 'VIP', value: 'VIP' },
];

const CustomSelect = ({ 
  icon, 
  value, 
  options, 
  onChange 
}: { 
  icon: string, 
  value: string, 
  options: {label: string, value: string}[], 
  onChange: (val: any) => void 
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center bg-surface-container-low rounded-full px-4 py-2 border transition-all min-w-[200px] justify-between ${isOpen ? 'border-primary ring-2 ring-primary/20 bg-primary/5' : 'border-outline-variant/10 hover:border-primary/50'}`}
      >
        <div className="flex items-center">
          <span className={`material-symbols-outlined text-sm mr-2 ${isOpen ? 'text-primary' : 'text-neutral-500'}`}>{icon}</span>
          <span className={`text-sm font-medium ${isOpen ? 'text-primary' : 'text-on-surface'}`}>{options.find(o => o.value === value)?.label}</span>
        </div>
        <span className={`material-symbols-outlined text-sm transition-transform ${isOpen ? 'text-primary' : 'text-neutral-400'}`} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>expand_more</span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)}></div>
          <div className="absolute top-full mt-2 left-0 w-full bg-white border border-outline-variant/10 rounded-2xl shadow-2xl z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            {options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors ${value === opt.value ? 'bg-primary text-on-primary' : 'hover:bg-surface-container-low text-on-surface'}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const MembersDashboard = () => {
  const navigate = useNavigate();

  // 1. Definir los "Estados" (State Management)
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilterType>('Todos');
  const [planFilter, setPlanFilter] = useState<PlanType>('Todos');
  const [members, setMembers] = useState<Member[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // 3. Implementar un "Debounce" (Optimización Crítica)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // 4. Sincronizar Filtros con la API Real
  useEffect(() => {
    const fetchClientes = async () => {
      setIsLoading(true);
      try {
        // 1. Llamada real al backend a través del servicio
        const datosReales = await getClientes();

        // 2. MAPEO (El Adaptador): Convertimos el 'Cliente' de Django al 'Member' de React
        let result: Member[] = datosReales.map((cliente: Cliente) => ({
          id: cliente.codigo_cliente, // Usamos el código de 6 dígitos
          name: `${cliente.nombres} ${cliente.apellido_paterno}`,
          status: cliente.estatus ? 'Activo' : 'Inactivo', // Traducción de Booleano a String
          
          //  DATOS TEMPORALES 
          // ! Estos se hardcodean por ahora hasta conectar el endpoint de Membresías/Asistencias
          plan: 'Básico', 
          antiguedad: 'Nuevo',
          cumplimiento: 100 
        }));

        // 3. Filtrado Local (Client-Side Filtering)
        if (debouncedSearchTerm) {
          const lower = debouncedSearchTerm.toLowerCase();
          result = result.filter(
            m => m.name.toLowerCase().includes(lower) || m.id.toLowerCase().includes(lower)
          );
        }

        if (statusFilter !== 'Todos') {
          result = result.filter(m => m.status === statusFilter);
        }

        if (planFilter !== 'Todos') {
          result = result.filter(m => m.plan === planFilter);
        }

        // 4. Actualizamos el estado visual
        setMembers(result);
        
      } catch (error) {
        console.error("Error al obtener los clientes de Django:", error);
        // Opcional: Podrías manejar un estado de error aquí para mostrar un Toast o alerta
      } finally {
        setIsLoading(false);
      }
    };

    fetchClientes();
  }, [debouncedSearchTerm, statusFilter, planFilter]);

  // Utilidad para color de estado
  const getStatusColor = (status: MemberStatus) => {
    switch (status) {
      case 'Activo': return 'bg-green-100 text-green-700 border-green-200';
      case 'Por Vencer': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Inactivo': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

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
          onClick={() => navigate('/registro')}
          className="bg-primary text-on-primary px-8 py-4 rounded-2xl font-black text-xs tracking-widest uppercase shadow-lg hover:scale-105 transition-all flex items-center space-x-3"
        >
          <span className="material-symbols-outlined">person_add</span>
          <span>Agregar Cliente</span>
        </button>
      </div>

      {/* TARJETAS DE MÉTRICAS */}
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

      {/* TABLA DE GESTIÓN CON FILTROS */}
      <div className="bg-white rounded-3xl shadow-xl border border-outline-variant/5 overflow-hidden flex flex-col min-h-[400px]">
        {/* 2. Construir la Interfaz de Filtros (UI) */}
        <div className="p-6 border-b border-outline-variant/10 flex flex-wrap gap-4 justify-between items-center bg-surface-lowest/50">
          <div className="relative flex-1 min-w-[250px] max-w-md">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">search</span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar socio por nombre o ID..."
              className="w-full bg-surface-container-low pl-12 pr-6 py-3 rounded-full text-sm outline-none focus:ring-2 ring-primary/20 transition-all border border-transparent focus:border-primary/20"
            />
          </div>
          
          <div className="flex items-center space-x-3 flex-wrap gap-y-3">
            <CustomSelect 
              icon="filter_alt"
              value={statusFilter}
              options={STATUS_OPTIONS}
              onChange={(val) => setStatusFilter(val as StatusFilterType)}
            />

            <CustomSelect 
              icon="category"
              value={planFilter}
              options={PLAN_OPTIONS}
              onChange={(val) => setPlanFilter(val as PlanType)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-x-auto relative">
          {isLoading ? (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center space-y-4">
               <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
               <p className="text-sm font-bold text-primary tracking-widest uppercase">Cargando socios...</p>
            </div>
          ) : null}

          <table className="w-full text-left min-w-[800px]">
            <thead className="bg-surface-container-lowest sticky top-0">
              <tr>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Socio</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Estado</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Plan</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Antigüedad</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Cumplimiento</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              {/* 6. Renderizado Condicional */}
              {members.length > 0 ? (
                members.map((member) => (
                  <tr key={member.id} className="hover:bg-surface-container-low transition-colors group">
                    <td className="p-6 flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold font-headline uppercase">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-on-surface">{member.name}</p>
                        <p className="text-xs text-neutral-500 font-mono">#{member.id}</p>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border ${getStatusColor(member.status)}`}>
                        {member.status}
                      </span>
                    </td>
                    <td className="p-6">
                      <span className="bg-surface-variant px-3 py-1 rounded-lg text-xs font-bold text-on-surface">
                        {member.plan}
                      </span>
                    </td>
                    <td className="p-6 text-sm text-neutral-600 font-medium">{member.antiguedad}</td>
                    <td className="p-6">
                      <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-tertiary h-full transition-all duration-1000" 
                          style={{ width: `${member.cumplimiento}%` }}
                        ></div>
                      </div>
                      <p className="text-[9px] font-bold text-tertiary mt-1">{member.cumplimiento}% ASISTENCIA</p>
                    </td>
                    <td className="p-6 text-center">
                      <button className="bg-surface-variant p-2 rounded-lg hover:bg-primary hover:text-white transition-all opacity-0 group-hover:opacity-100">
                        <span className="material-symbols-outlined text-sm">edit</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-neutral-500">
                    <span className="material-symbols-outlined text-5xl mb-4 opacity-50">search_off</span>
                    <p className="font-headline font-bold text-lg">No se encontraron socios</p>
                    <p className="text-sm mt-1">Prueba con otros términos de búsqueda o filtros.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};