export const Sidebar = () => {
  return (
    <aside className="bg-surface dark:bg-neutral-950 h-screen w-64 fixed left-0 top-0 border-r border-outline-variant/10 flex flex-col p-6 space-y-4 z-50">
      <div className="flex flex-col mb-8">
        <div className="flex items-center space-x-3 mb-1">
          <div className="w-8 h-8 bg-primary-container rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary-container text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>fitness_center</span>
          </div>
          <span className="font-headline font-extrabold text-xl tracking-tighter text-on-surface uppercase">Avispero</span>
        </div>
        <span className="text-[10px] font-bold text-neutral-500 ml-11 tracking-widest uppercase opacity-60">Control Panel</span>
      </div>

      <nav className="space-y-1 flex-1">
        <SidebarLink icon="login" label="Check-in" active />
        <SidebarLink icon="group" label="Miembros" />
        <SidebarLink icon="calendar_today" label="Horarios" />
        <SidebarLink icon="payments" label="Pagos" />
        <SidebarLink icon="settings" label="Configuración" />
      </nav>

      <div className="mt-auto">
        <button className="w-full py-4 bg-primary text-on-primary font-extrabold tracking-widest text-xs rounded-xl hover:bg-primary-dim transition-all active:scale-95">
          QUICK SCAN
        </button>
      </div>
    </aside>
  );
};

// Sub-componente interno para los links
const SidebarLink = ({ icon, label, active = false }: { icon: string, label: string, active?: boolean }) => (
  <a className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
    active 
    ? 'bg-primary-container text-on-primary-container font-bold shadow-sm' 
    : 'text-on-surface-variant hover:bg-surface-container-high'
  }`} href="#">
    <span className="material-symbols-outlined text-xl">{icon}</span>
    <span className="font-body text-sm">{label}</span>
  </a>
);