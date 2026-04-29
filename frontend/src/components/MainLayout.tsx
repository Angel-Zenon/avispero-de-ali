import { Outlet } from "react-router-dom"; // <--- IMPORTANTE
import { Sidebar } from "./Sidebar";
import { TopAppBar } from "./TopAppBar";

export const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-surface">
      {/* El Sidebar se queda fijo a la izquierda */}
      <Sidebar />
      
      {/* Contenedor principal a la derecha del Sidebar */}
      <div className="flex-1 ml-64 flex flex-col">
        <TopAppBar />
        
        {/* El contenido dinámico cambia aquí abajo */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Ya no recibimos {children} como prop. 
            <Outlet /> renderizará automáticamente AccessControl o MembersDashboard
            dependiendo de la URL en la que estés.
          */}
          <Outlet /> 
        </main>
      </div>
    </div>
  );
};