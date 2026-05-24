import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';

export const TopAppBar = () => {
  const navigate = useNavigate();
  const { user, isLoading, logout } = useAuth();
  
  // Estados para Menús
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  
  // Referencias para Click Outside (Definidas para tu uso futuro)
  const profileRef = useRef<HTMLDivElement>(null);

  if (isLoading) return <div>Cargando...</div>;

  const handleLogout = () => {
    // ejecutamos el log out para eliminar cualquier residuo
    logout(); 
    navigate('/login'); 
  };

  //  VARIABLES 
  const nombreCompleto = user ? `${user.first_name} ${user.last_name}` : 'Invitado';
  const rolTexto = user?.is_staff ? 'Administrador' : 'Recepcionista'; // todo actualzar segun la lista y el rol que tenga
  const correo = user?.email || 'Sin correo asignado';
  
  // Generamos el avatar dinámicamente basado en el nombre real
  const avatarUrl = user 
    ? `https://ui-avatars.com/api/?name=${encodeURIComponent(user.first_name + ' ' + user.last_name)}&background=ffd709&color=453900&bold=true`
    : `https://ui-avatars.com/api/?name=Inv&background=cccccc&color=ffffff&bold=true`;

  return (
    <>
      <header className="bg-white/80 backdrop-blur-md flex justify-between items-center px-8 h-20 w-full sticky top-0 z-40 border-b border-outline-variant/5">
        <div className="flex items-center space-x-8">
          {/* Identidad de la Plataforma */}
          <div className="flex items-center space-x-2">
            <div className="flex flex-col">
              <span className="text-xl font-black text-on-surface tracking-tighter font-headline uppercase leading-none">
                AVISPERO <span className="text-primary italic text-2xl">OS</span>
              </span>
              <div className="flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-tertiary rounded-full animate-pulse"></span>
                <span className="text-[9px] font-bold text-tertiary uppercase tracking-widest">
                  Sistema Activo
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          {/* Acciones Rápidas */}
          <div className="flex items-center space-x-2">
            {/* Ayuda */}
            <button 
              onClick={() => setIsHelpOpen(true)}
              className="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-high p-2 rounded-xl transition-all"
            >
              help
            </button>
          </div>

          {/* Perfil del Staff */}
          <div className="flex items-center space-x-3 border-l pl-6 border-outline-variant/20 relative" ref={profileRef}>
            <div className="text-right hidden sm:block">
              {/* Inyección Dinámica del Nombre */}
              <p className="text-xs font-black text-on-surface uppercase">{nombreCompleto}</p>
              {/* Inyección Dinámica del Rol */}
              <p className="text-[10px] text-primary font-bold uppercase tracking-tighter bg-primary-container/30 px-2 py-0.5 rounded-md text-center">
                {rolTexto}
              </p>
            </div>
            
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className={`w-10 h-10 rounded-full overflow-hidden border-2 shadow-sm transition-transform ${isProfileOpen ? 'scale-105 border-primary' : 'border-primary-container hover:scale-105'}`}
            >
              <img 
                alt="Profile Avatar" 
                src={avatarUrl} 
              />
            </button>

            {/* Dropdown de Perfil */}
            {isProfileOpen && (
              <div className="absolute top-full mt-4 right-0 w-64 bg-white border border-outline-variant/10 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                <div className="p-4 border-b border-outline-variant/10 bg-surface-lowest">
                  {/* Datos en el Dropdown */}
                  <p className="text-sm font-bold text-on-surface">{nombreCompleto}</p>
                  <p className="text-xs text-neutral-500">{correo}</p>
                </div>
                <div className="p-2 flex flex-col">
                  <button className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-surface-container-low transition-colors text-sm font-medium text-on-surface text-left">
                    <span className="material-symbols-outlined text-[20px]">person</span>
                    <span>Ver Perfil</span>
                  </button>
                  <button className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-surface-container-low transition-colors text-sm font-medium text-on-surface text-left">
                    <span className="material-symbols-outlined text-[20px]">settings</span>
                    <span>Configuración de Cuenta</span>
                  </button>
                </div>
                <div className="p-2 border-t border-outline-variant/10">
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors text-sm font-bold text-left"
                  >
                    <span className="material-symbols-outlined text-[20px]">logout</span>
                    <span>Cerrar Sesión</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Panel Lateral (Drawer) de Ayuda - Permanece intacto */}
      {isHelpOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 animate-in fade-in"
            onClick={() => setIsHelpOpen(false)}
          ></div>
          
          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-lowest">
              <h2 className="font-headline font-black text-xl text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">support_agent</span>
                Centro de Ayuda
              </h2>
              <button 
                onClick={() => setIsHelpOpen(false)}
                className="material-symbols-outlined text-neutral-400 hover:text-on-surface p-1 rounded-full hover:bg-surface-container-low transition-colors"
              >
                close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              <section>
                <h3 className="text-xs font-black tracking-widest uppercase text-neutral-400 mb-4">Guías Rápidas</h3>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 rounded-xl border border-outline-variant/10 hover:border-primary/30 hover:bg-primary/5 transition-all flex items-center gap-3 group">
                    <span className="material-symbols-outlined text-neutral-400 group-hover:text-primary transition-colors">person_add</span>
                    <span className="text-sm font-bold text-on-surface">Cómo registrar un socio</span>
                  </button>
                  <button className="w-full text-left p-3 rounded-xl border border-outline-variant/10 hover:border-primary/30 hover:bg-primary/5 transition-all flex items-center gap-3 group">
                    <span className="material-symbols-outlined text-neutral-400 group-hover:text-primary transition-colors">payments</span>
                    <span className="text-sm font-bold text-on-surface">Procesar un pago nuevo</span>
                  </button>
                  <button className="w-full text-left p-3 rounded-xl border border-outline-variant/10 hover:border-primary/30 hover:bg-primary/5 transition-all flex items-center gap-3 group">
                    <span className="material-symbols-outlined text-neutral-400 group-hover:text-primary transition-colors">qr_code_scanner</span>
                    <span className="text-sm font-bold text-on-surface">Control de acceso</span>
                  </button>
                </div>
              </section>

              <section>
                <h3 className="text-xs font-black tracking-widest uppercase text-neutral-400 mb-4">Documentación Oficial</h3>
                <button className="w-full bg-surface-container-low text-on-surface px-4 py-4 rounded-xl font-bold text-sm tracking-wide shadow-sm hover:scale-[1.02] transition-all flex items-center justify-center gap-2 border border-outline-variant/10">
                  <span className="material-symbols-outlined">picture_as_pdf</span>
                  Descargar Manual (PDF)
                </button>
              </section>
            </div>

            <div className="p-6 border-t border-outline-variant/10 bg-surface-lowest text-center">
                <div className="w-12 h-12 mx-auto bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-2xl">fitness_center</span>
                </div>
                <p className="font-headline font-black text-on-surface text-lg leading-none">Avispero OS</p>
                <p className="text-xs font-bold text-primary tracking-widest uppercase mt-1 mb-4">Versión 1.0.0-beta</p>
                <p className="text-xs text-neutral-500 font-medium leading-relaxed">
                  Desarrollado con ♥ por:<br/>
                  <strong className="text-on-surface">Equipo Avispero</strong>
                </p>
            </div>
          </div>
        </>
      )}
    </>
  );
};