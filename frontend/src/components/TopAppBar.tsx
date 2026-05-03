export const TopAppBar = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md flex justify-between items-center px-8 h-20 w-full sticky top-0 z-40 border-b border-outline-variant/5">
      <div className="flex items-center space-x-8">
        {/* Identidad de la Plataforma Actualizada */}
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

        {/* Barra de Búsqueda */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50">search</span>
          <input 
            className="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-sm focus:ring-2 focus:ring-primary-container w-72 outline-none transition-all placeholder:text-on-surface-variant/40" 
            placeholder="Buscar socio por nombre o ID..." 
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center space-x-6">
        {/* Acciones Rápidas */}
        <div className="flex items-center space-x-2">
          <button className="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-high p-2 rounded-xl transition-all">
            notifications
          </button>
          <button className="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-high p-2 rounded-xl transition-all">
            help
          </button>
        </div>

        {/* Perfil del Staff */}
        <div className="flex items-center space-x-3 border-l pl-6 border-outline-variant/20">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-black text-on-surface uppercase">Irving José</p>
            <p className="text-[10px] text-primary font-bold uppercase tracking-tighter bg-primary-container/30 px-2 py-0.5 rounded-md">
              Administrador
            </p>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container shadow-sm hover:scale-105 transition-transform cursor-pointer">
            <img 
              alt="Profile" 
              src="https://ui-avatars.com/api/?name=Irving+Jose&background=ffd709&color=453900&bold=true" 
            />
          </div>
        </div>
      </div>
    </header>
  );
};