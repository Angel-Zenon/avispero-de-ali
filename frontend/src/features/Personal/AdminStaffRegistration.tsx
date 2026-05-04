import { useState } from 'react';

export const AdminStaffRegistration = () => {
  const [roleType, setRoleType] = useState<'staff' | 'entrenador'>('staff');

  return (
    <div className="max-w-3xl mx-auto p-12">
      {/* Header Section */}
      <div className="mb-12 text-center">
        <div className="inline-flex bg-surface-container rounded-xl p-1 shadow-sm mb-8">
          <button 
            onClick={() => setRoleType('staff')}
            className={`px-8 py-2 rounded-lg transition-all ${roleType === 'staff' ? 'bg-white text-on-surface font-bold shadow-sm' : 'text-on-surface-variant hover:text-on-surface font-medium'}`}
          >
            Trabajador de Gym
          </button>
          <button 
            onClick={() => setRoleType('entrenador')}
            className={`px-8 py-2 rounded-lg transition-all ${roleType === 'entrenador' ? 'bg-white text-on-surface font-bold shadow-sm' : 'text-on-surface-variant hover:text-on-surface font-medium'}`}
          >
            Entrenador
          </button>
        </div>
        <h2 className="text-4xl font-extrabold text-on-background tracking-tight mb-2 font-headline">Alta de Nuevo Personal</h2>
        <p className="text-on-surface-variant text-lg">Ingresa los datos para integrar un nuevo miembro al equipo.</p>
      </div>

      {/* Focused Form Section */}
      <div className="space-y-8">
        {/* CURP Primary Input */}
        <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-surface-container-high">
          <label className="block text-xs font-bold uppercase tracking-widest text-primary mb-4 font-body">Validación de Identidad</label>
          <div className="relative">
            <input 
              className="w-full bg-surface-container-highest border-none outline-none rounded-xl py-5 px-6 text-xl font-semibold focus:ring-2 focus:ring-primary-container transition-all placeholder:text-outline-variant" 
              placeholder="Ingresar CURP" 
              type="text" 
            />
          </div>
        </div>

        {/* Personal Information Section */}
        <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-surface-container-high">
          <div className="border-b border-surface-container-high pb-4 mb-8">
            <h3 className="text-xl font-bold font-headline">Información Personal</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-6 mb-8 font-body">
            <div className="space-y-2 flex flex-col">
              <label className="text-sm font-semibold text-on-surface-variant ml-1">Nombre Completo</label>
              <input 
                className="w-full bg-surface-container border-none outline-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all" 
                placeholder="Ej. Juan Pérez" 
                type="text" 
              />
            </div>
            
            <div className="space-y-2 flex flex-col">
              <label className="text-sm font-semibold text-on-surface-variant ml-1">Fecha de Nacimiento</label>
              <input 
                className="w-full bg-surface-container border-none outline-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all" 
                type="date" 
              />
            </div>
            
            <div className="space-y-2 flex flex-col">
              <label className="text-sm font-semibold text-on-surface-variant ml-1">Correo Electrónico</label>
              <input 
                className="w-full bg-surface-container border-none outline-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all" 
                placeholder="email@ejemplo.com" 
                type="email" 
              />
            </div>
            
            <div className="space-y-2 flex flex-col">
              <label className="text-sm font-semibold text-on-surface-variant ml-1">Teléfono de Contacto</label>
              <input 
                className="w-full bg-surface-container border-none outline-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all" 
                placeholder="55 1234 5678" 
                type="tel" 
              />
            </div>
            
            {/* Campos extra para Entrenador */}
            {roleType === 'entrenador' && (
              <div className="space-y-2 flex flex-col col-span-2 mt-4 pt-6 border-t border-surface-container-high">
                <label className="text-sm font-semibold text-on-surface-variant ml-1">Especialidad Principal</label>
                <input 
                  className="w-full bg-surface-container border-none outline-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all" 
                  placeholder="Ej. Levantamiento de Pesas, CrossFit, Yoga..." 
                  type="text" 
                />
              </div>
            )}
          </div>
          
          <div className="pt-6 border-t border-surface-container flex flex-col items-center">
            <div className="flex items-center gap-8 mb-8 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant">Rol:</span>
                <span className="px-3 py-1 bg-tertiary-container text-on-tertiary-container text-xs font-black rounded-full uppercase tracking-wider">
                  {roleType === 'staff' ? 'Staff Gym' : 'Entrenador'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant">Sucursal:</span>
                <span className="font-bold">IronCore Central</span>
              </div>
            </div>
            
            <button className="w-full max-w-md bg-gradient-to-br from-[#ffd709] to-[#efc900] text-on-primary-container font-black py-5 rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-95 transition-all text-lg tracking-tight uppercase">
              Finalizar Registro de Personal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
