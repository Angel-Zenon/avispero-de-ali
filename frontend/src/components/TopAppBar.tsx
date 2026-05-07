import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const TopAppBar = () => {
  const navigate = useNavigate();
  
  // Estados para Menús
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  
  // Estado para Búsqueda
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Referencias para Click Outside
  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Cerrar menús al dar click afuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Simulación de Notificaciones
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'warning', title: 'Membresía por vencer', message: 'Socio #992810 vence en 3 días.', time: 'Hace 5 min', isRead: false },
    { id: 2, type: 'error', title: 'Stock Bajo', message: 'Quedan 5 botellas de Agua 1L.', time: 'Hace 1 hora', isRead: false },
    { id: 3, type: 'info', title: 'Reporte de Falla', message: 'Caminadora 3 reparada.', time: 'Hace 2 horas', isRead: false },
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  // Simulación de Búsqueda
  const mockSearchResults = [
    { id: '992810', name: 'Irving Pérez' },
    { id: '112231', name: 'Maria Gonzalez' },
  ].filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.id.includes(searchTerm));

  const handleLogout = () => {
    // Aquí se limpiaría el token en un futuro
    navigate('/login');
  };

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

          {/* Barra de Búsqueda Global */}
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50">search</span>
            <input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              className="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-sm focus:ring-2 focus:ring-primary-container w-72 outline-none transition-all placeholder:text-on-surface-variant/40" 
              placeholder="Buscar socio rápido..." 
              type="text"
            />
            
            {/* Resultados de Búsqueda Flotantes */}
            {isSearchFocused && searchTerm && (
              <div className="absolute top-full mt-2 left-0 w-full bg-white border border-outline-variant/10 rounded-2xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
                {mockSearchResults.length > 0 ? (
                  mockSearchResults.map(res => (
                    <button 
                      key={res.id} 
                      onClick={() => navigate('/members')}
                      className="w-full text-left px-4 py-3 hover:bg-surface-container-low transition-colors flex flex-col border-b border-outline-variant/5 last:border-0"
                    >
                      <span className="text-sm font-bold text-on-surface">{res.name}</span>
                      <span className="text-xs text-neutral-500 font-mono">#{res.id}</span>
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-sm text-neutral-500">
                    No hay resultados
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-6">
          {/* Acciones Rápidas */}
          <div className="flex items-center space-x-2">
            
            {/* Notificaciones */}
            <div className="relative" ref={notifRef}>
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className={`material-symbols-outlined text-on-surface-variant p-2 rounded-xl transition-all relative ${isNotificationsOpen ? 'bg-surface-container-high' : 'hover:bg-surface-container-high'}`}
              >
                notifications
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                )}
              </button>

              {/* Dropdown Notificaciones */}
              {isNotificationsOpen && (
                <div className="absolute top-full mt-2 right-0 w-80 bg-white border border-outline-variant/10 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <div className="p-4 border-b border-outline-variant/10 flex justify-between items-center bg-surface-lowest">
                    <span className="font-bold text-sm uppercase tracking-widest text-on-surface">Notificaciones</span>
                    {unreadCount > 0 && (
                      <button onClick={markAllAsRead} className="text-xs text-primary font-bold hover:underline">
                        Marcar todas leídas
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 || unreadCount === 0 ? (
                      <div className="p-6 text-center text-sm text-neutral-500 flex flex-col items-center">
                         <span className="material-symbols-outlined text-4xl mb-2 opacity-50">notifications_paused</span>
                         No tienes notificaciones nuevas.
                      </div>
                    ) : (
                      notifications.filter(n => !n.isRead).map(notif => (
                        <div 
                          key={notif.id} 
                          onClick={() => markAsRead(notif.id)}
                          className="p-4 border-b border-outline-variant/5 last:border-0 hover:bg-surface-container-low transition-colors cursor-pointer flex gap-3 items-start"
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            notif.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                            notif.type === 'error' ? 'bg-red-100 text-red-600' :
                            'bg-blue-100 text-blue-600'
                          }`}>
                            <span className="material-symbols-outlined text-[16px]">
                              {notif.type === 'warning' ? 'warning' : notif.type === 'error' ? 'inventory_2' : 'info'}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-on-surface leading-tight">{notif.title}</p>
                            <p className="text-xs text-on-surface-variant mt-0.5">{notif.message}</p>
                            <p className="text-[10px] text-neutral-400 mt-1 font-medium">{notif.time}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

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
              <p className="text-xs font-black text-on-surface uppercase">Irving José</p>
              <p className="text-[10px] text-primary font-bold uppercase tracking-tighter bg-primary-container/30 px-2 py-0.5 rounded-md text-center">
                Administrador
              </p>
            </div>
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className={`w-10 h-10 rounded-full overflow-hidden border-2 shadow-sm transition-transform ${isProfileOpen ? 'scale-105 border-primary' : 'border-primary-container hover:scale-105'}`}
            >
              <img 
                alt="Profile" 
                src="https://ui-avatars.com/api/?name=Irving+Jose&background=ffd709&color=453900&bold=true" 
              />
            </button>

            {/* Dropdown de Perfil */}
            {isProfileOpen && (
              <div className="absolute top-full mt-4 right-0 w-64 bg-white border border-outline-variant/10 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                <div className="p-4 border-b border-outline-variant/10 bg-surface-lowest">
                  <p className="text-sm font-bold text-on-surface">Irving José</p>
                  <p className="text-xs text-neutral-500">irving@ironcore.com</p>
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

      {/* Panel Lateral (Drawer) de Ayuda */}
      {isHelpOpen && (
        <>
          {/* Overlay Oscuro */}
          <div 
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 animate-in fade-in"
            onClick={() => setIsHelpOpen(false)}
          ></div>
          
          {/* Drawer Side Panel */}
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
              
              {/* Sección: Guías Rápidas */}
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

              {/* Sección: Documentación */}
              <section>
                <h3 className="text-xs font-black tracking-widest uppercase text-neutral-400 mb-4">Documentación Oficial</h3>
                <button className="w-full bg-surface-container-low text-on-surface px-4 py-4 rounded-xl font-bold text-sm tracking-wide shadow-sm hover:scale-[1.02] transition-all flex items-center justify-center gap-2 border border-outline-variant/10">
                  <span className="material-symbols-outlined">picture_as_pdf</span>
                  Descargar Manual (PDF)
                </button>
              </section>
            </div>

            {/* Créditos y Versión Footer */}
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