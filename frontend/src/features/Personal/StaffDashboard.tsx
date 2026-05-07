import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Role = 'Entrenador' | 'Recepcionista' | 'Admin';

interface Employee {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'Activo' | 'Inactivo';
}

const MOCK_STAFF: Employee[] = [
  { id: 'EMP-001', name: 'Carlos Mendoza', email: 'carlos@gym.com', role: 'Entrenador', status: 'Activo' },
  { id: 'EMP-002', name: 'Ana López', email: 'ana.lopez@gym.com', role: 'Recepcionista', status: 'Activo' },
  { id: 'EMP-003', name: 'Luis García', email: 'luis@gym.com', role: 'Entrenador', status: 'Inactivo' },
];

const MOCK_ATTENDANCE = [
  { id: 1, name: 'Carlos Mendoza', role: 'Entrenador', checkIn: '06:00 AM', checkOut: '14:00 PM', status: 'Turno Completado' },
  { id: 2, name: 'Ana López', role: 'Recepcionista', checkIn: '13:50 PM', checkOut: '--:--', status: 'En Turno' },
];

export const StaffDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'Directorio' | 'Asistencia'>('Directorio');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="p-8 space-y-8 bg-surface-lowest min-h-screen animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="font-headline font-extrabold text-5xl text-on-surface tracking-tight">
            Gestión de Personal
          </h1>
          <p className="text-on-surface-variant font-medium mt-2">
            Administra el directorio de empleados y el control de horarios.
          </p>
        </div>
        <button
          onClick={() => navigate('/personal/nuevo')}
          className="bg-primary text-on-primary px-8 py-4 rounded-2xl font-black text-xs tracking-widest uppercase shadow-lg hover:scale-105 transition-all flex items-center space-x-3"
        >
          <span className="material-symbols-outlined">badge</span>
          <span>Alta de Personal</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-outline-variant/10 pb-4">
        <button 
          onClick={() => setActiveTab('Directorio')}
          className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'Directorio' ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
        >
          Directorio de Staff
        </button>
        <button 
          onClick={() => setActiveTab('Asistencia')}
          className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'Asistencia' ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
        >
          Control de Asistencia
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-outline-variant/5 overflow-hidden flex flex-col min-h-[400px]">
        {activeTab === 'Directorio' ? (
          <>
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-lowest/50">
              <div className="relative flex-1 min-w-[250px] max-w-md">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">search</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por nombre o rol..."
                  className="w-full bg-surface-container-low pl-12 pr-6 py-3 rounded-full text-sm outline-none focus:ring-2 ring-primary/20 transition-all border border-transparent focus:border-primary/20"
                />
              </div>
            </div>

            <div className="flex-1 overflow-x-auto relative">
              <table className="w-full text-left min-w-[800px]">
                <thead className="bg-surface-container-lowest sticky top-0">
                  <tr>
                    <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Empleado</th>
                    <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">ID</th>
                    <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Rol</th>
                    <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Estatus</th>
                    <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/5">
                  {MOCK_STAFF.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.role.toLowerCase().includes(searchQuery.toLowerCase())).map((emp) => (
                    <tr key={emp.id} className="hover:bg-surface-container-low transition-colors group">
                      <td className="p-6 flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold uppercase">
                          {emp.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-on-surface">{emp.name}</p>
                          <p className="text-xs text-neutral-500 font-mono">{emp.email}</p>
                        </div>
                      </td>
                      <td className="p-6 text-sm text-neutral-500 font-mono">{emp.id}</td>
                      <td className="p-6">
                        <span className="bg-surface-variant px-3 py-1 rounded-lg text-xs font-bold text-on-surface">
                          {emp.role}
                        </span>
                      </td>
                      <td className="p-6">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border ${emp.status === 'Activo' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}`}>
                          {emp.status}
                        </span>
                      </td>
                      <td className="p-6 text-center">
                        <button className="bg-surface-variant p-2 rounded-lg hover:bg-primary hover:text-white transition-all opacity-0 group-hover:opacity-100 mx-auto">
                          <span className="material-symbols-outlined text-sm">edit</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="flex-1 overflow-x-auto relative p-6">
             <table className="w-full text-left min-w-[800px] border border-outline-variant/10 rounded-2xl overflow-hidden">
                <thead className="bg-surface-container-lowest">
                  <tr>
                    <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Personal</th>
                    <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Rol</th>
                    <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Entrada</th>
                    <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Salida</th>
                    <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">Estado Turno</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/5">
                  {MOCK_ATTENDANCE.map((record) => (
                    <tr key={record.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="p-6 font-bold text-on-surface">{record.name}</td>
                      <td className="p-6 text-sm text-neutral-500">{record.role}</td>
                      <td className="p-6 font-bold text-green-600">{record.checkIn}</td>
                      <td className="p-6 font-bold text-neutral-500">{record.checkOut}</td>
                      <td className="p-6">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${record.status === 'En Turno' ? 'bg-blue-100 text-blue-700' : 'bg-surface-variant text-on-surface-variant'}`}>
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
          </div>
        )}
      </div>
    </div>
  );
};
