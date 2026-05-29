import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmpleados, type Empleado } from './StaffService';

type Role = 'Entrenador' | 'Staff Gym';

interface Employee {
  id: number;
  name: string;
  email: string;
  role: Role;
  branch: string;
  status: 'Activo' | 'Inactivo';
}

const initialEmployees: Employee[] = [
  { id: 1, name: 'Carlos Mendoza', email: 'carlos@ironcore.com', role: 'Entrenador', branch: 'IronCore Central', status: 'Activo' },
  { id: 2, name: 'Ana López', email: 'ana.lopez@ironcore.com', role: 'Staff Gym', branch: 'IronCore Norte', status: 'Activo' },
  { id: 3, name: 'Luis García', email: 'luis@ironcore.com', role: 'Entrenador', branch: 'IronCore Sur', status: 'Inactivo' },
];

export const AdminStaffManager = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [filter, setFilter] = useState<'Todos' | 'Entrenador' | 'Staff Gym'>('Todos');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchStaff = async () => {
      setIsLoading(true);
      try {
        const data = await getEmpleados();
        if (data && data.length > 0) {
          const mapped = data.map((emp: Empleado) => ({
            id: emp.usuario.id,
            name: `${emp.usuario.first_name} ${emp.usuario.last_name}`,
            email: emp.usuario.email,
            role: (emp.cargo.nombre.toLowerCase().includes('entrenador') ? 'Entrenador' : 'Staff Gym') as Role,
            branch: 'IronCore Central',
            status: (emp.usuario.is_active ? 'Activo' : 'Inactivo') as 'Activo' | 'Inactivo'
          }));
          setEmployees(mapped);
        }
      } catch (error) {
        console.warn("No se pudieron cargar empleados desde la API, usando datos iniciales.", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStaff();
  }, []);

  const filteredEmployees = employees.filter(emp => filter === 'Todos' || emp.role === filter);

  return (
    <div className="max-w-6xl mx-auto p-12">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-extrabold text-on-background tracking-tight mb-2 font-headline">Gestor de Personal</h2>
          <p className="text-on-surface-variant text-lg">Administra a los trabajadores y entrenadores del gimnasio.</p>
        </div>
        
        {/* Filtros tipo Tabs */}
        <div className="inline-flex bg-surface-container rounded-xl p-1 shadow-sm">
          <button 
            onClick={() => setFilter('Todos')}
            className={`px-6 py-2 rounded-lg transition-all text-sm ${filter === 'Todos' ? 'bg-white text-on-surface font-bold shadow-sm' : 'text-on-surface-variant hover:text-on-surface font-medium'}`}
          >
            Todos
          </button>
          <button 
            onClick={() => setFilter('Staff Gym')}
            className={`px-6 py-2 rounded-lg transition-all text-sm ${filter === 'Staff Gym' ? 'bg-white text-on-surface font-bold shadow-sm' : 'text-on-surface-variant hover:text-on-surface font-medium'}`}
          >
            Trabajadores
          </button>
          <button 
            onClick={() => setFilter('Entrenador')}
            className={`px-6 py-2 rounded-lg transition-all text-sm ${filter === 'Entrenador' ? 'bg-white text-on-surface font-bold shadow-sm' : 'text-on-surface-variant hover:text-on-surface font-medium'}`}
          >
            Entrenadores
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-outline-variant/5 overflow-hidden">
        <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
           <input 
            type="text" 
            placeholder="Buscar empleado por nombre o rol..." 
            className="bg-surface-container-low px-6 py-3 rounded-full text-sm w-96 outline-none focus:ring-2 ring-primary/20"
           />
           <button
             onClick={() => navigate('/admin/personal')}
             className="bg-primary text-on-primary px-8 py-4 rounded-2xl font-black text-xs tracking-widest uppercase shadow-lg hover:scale-105 transition-all flex items-center space-x-3"
           >
             <span className="material-symbols-outlined">person_add</span>
             <span>Agregar Empleado</span>
           </button>
        </div>
        
        <table className="w-full text-left font-body">
          <thead className="bg-surface-container-lowest">
            <tr>
              <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Empleado</th>
              <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Rol</th>
              <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Sucursal</th>
              <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Estatus</th>
              <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/5">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="p-12 text-center text-neutral-500">
                  <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-2"></div>
                  <p className="text-xs font-bold text-primary uppercase">Cargando personal...</p>
                </td>
              </tr>
            ) : filteredEmployees.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-12 text-center text-on-surface-variant">
                  No se encontraron empleados.
                </td>
              </tr>
            ) : (
              filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-surface-container-low transition-colors">
                  <td className="p-6 flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-slate-200"></div>
                    <div>
                      <p className="font-bold text-on-surface">{emp.name}</p>
                      <p className="text-xs text-on-surface-variant">{emp.email}</p>
                    </div>
                  </td>
                  <td className="p-6">
                    {emp.role === 'Entrenador' ? (
                      <span className="px-3 py-1 bg-tertiary-container text-on-tertiary-container text-xs font-black rounded-full uppercase tracking-wider">Entrenador</span>
                    ) : (
                      <span className="px-3 py-1 bg-surface-container-high text-on-surface text-xs font-black rounded-full uppercase tracking-wider">Staff Gym</span>
                    )}
                  </td>
                  <td className="p-6 text-sm text-on-surface-variant font-medium">{emp.branch}</td>
                  <td className="p-6">
                    <span className={`flex items-center gap-2 text-xs font-bold ${emp.status === 'Activo' ? 'text-green-600' : 'text-neutral-500'}`}>
                      <span className={`w-2 h-2 rounded-full ${emp.status === 'Activo' ? 'bg-green-500' : 'bg-neutral-400'}`}></span> {emp.status}
                    </span>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center justify-end">
                      <button 
                        onClick={() => navigate(`/personal/editar/${emp.id}`)}
                        className="bg-surface-variant p-2 rounded-lg hover:bg-primary hover:text-white transition-all"
                        title="Editar empleado"
                      >
                        <span className="material-symbols-outlined text-sm">edit</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
