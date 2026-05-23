import { Link, Outlet, useLocation } from 'react-router-dom';
import { TopAppBar } from './TopAppBar';
import { Sidebar } from './Sidebar';

export const AdminLayout = () => {
  const location = useLocation();

  return (
    <div className="bg-surface text-on-background min-h-screen flex">
      {/* SideNavBar Shell */}
      <Sidebar />

      {/* Main Content Stage */}
      <main className="flex-1 ml-64 min-h-screen bg-white flex flex-col">
        {/* Top Navigation */}
        <TopAppBar />

        {/* Dynamic Content */}
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
