import { Link, Outlet, useLocation } from 'react-router-dom';

export const AdminLayout = () => {
  const location = useLocation();

  return (
    <div className="bg-surface text-on-background min-h-screen flex">
      {/* SideNavBar Shell */}
      <aside className="fixed left-0 top-0 h-screen flex flex-col p-6 z-40 w-72 bg-neutral-50 dark:bg-neutral-950 font-inter text-sm font-medium border-r border-neutral-200 dark:border-neutral-800">
        <div className="mb-10">
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-1">Admin Panel</h1>
          <p className="text-xs text-neutral-500 uppercase tracking-widest">IronCore Management</p>
        </div>
        
        <nav className="flex-1 space-y-2">
          <Link 
            to="/admin/gestor" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              location.pathname === '/admin/gestor' 
              ? 'bg-yellow-400 dark:bg-yellow-500 text-neutral-900 font-bold active:scale-[0.98]' 
              : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-200 dark:hover:bg-neutral-800'
            }`}
          >
            <span className="material-symbols-outlined" style={location.pathname === '/admin/gestor' ? { fontVariationSettings: "'FILL' 1" } : {}}>badge</span>
            <span>Gestor de Personal</span>
          </Link>

          <Link 
            to="/admin/personal" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              location.pathname === '/admin/personal' 
              ? 'bg-yellow-400 dark:bg-yellow-500 text-neutral-900 font-bold active:scale-[0.98]' 
              : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-200 dark:hover:bg-neutral-800'
            }`}
          >
            <span className="material-symbols-outlined" style={location.pathname === '/admin/personal' ? { fontVariationSettings: "'FILL' 1" } : {}}>person_add</span>
            <span>Alta de Nuevo Personal</span>
          </Link>
        </nav>
        
        <div className="mt-auto pt-6 border-t border-neutral-200 dark:border-neutral-800">
          <Link to="/admin/personal">
            <button className="w-full bg-gradient-to-br from-[#ffd709] to-[#efc900] text-on-primary-container font-bold py-4 rounded-xl shadow-lg hover:brightness-105 active:scale-95 transition-all mb-6">
              Nuevo Registro
            </button>
          </Link>
          
          <Link to="/login" className="flex items-center gap-3 px-4 py-3 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100">
            <span className="material-symbols-outlined">logout</span>
            <span>Cerrar Sesión</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Stage */}
      <main className="flex-1 ml-72 min-h-screen bg-white flex flex-col">
        
        {/* Top Navigation */}
        <header className="flex justify-between items-center px-8 h-20 w-full bg-white font-headline font-bold sticky top-0 z-30 border-b border-surface-container">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-black tracking-tight text-neutral-900">IronCore Gym</span>
            <span className="h-6 w-px bg-neutral-200"></span>
            <span className="text-neutral-500 font-medium">
              {location.pathname === '/admin/gestor' ? 'Gestor de Personal' : 'Registro de Personal'}
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative group">
              <span className="material-symbols-outlined text-neutral-500 group-hover:text-primary transition-colors cursor-pointer">notifications</span>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full"></span>
            </div>
            <Link to="/admin/settings" className="flex items-center">
              <span className="material-symbols-outlined text-neutral-500 hover:text-primary transition-colors cursor-pointer">settings</span>
            </Link>
            <img 
              alt="Administrator Avatar" 
              className="w-10 h-10 rounded-full object-cover border-2 border-primary-container shadow-sm" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoz36snzjXc-BQpWWna1Ewqie7DiXw7egJ5c-caWUUs9avWqrr8em8FXBg_CsXq0E1IKaNZR-bvUQYx3bgPNnD2xsEbqcjhvVSru04RC2gJrMzYyCsPXoQvUKQB7NziBvi7-2QAP7w9bimopBPABOAXelB-1-65fQXiO0Uk5qeJgeRreGTFscHnAUJYAPW6O0CwIsVaE3jRqFig6LblbGTsFiXC4oMgy0ZSot7AgsXIjGW9Bu5aiayg2BZArv4cAp0i7NsfU8Djnz_" 
            />
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
