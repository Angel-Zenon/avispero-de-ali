import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import { jwtDecode } from "jwt-decode";

interface DecodedToken {
    user_id: number;
    rol: string;
    exp: number;
}

export const Sidebar = () => {
    const location = useLocation();
    const { user, isLoading } = useAuth();

    if (isLoading) return <div className="w-64 bg-white h-screen border-r border-outline-variant/10 p-4">Cargando menú...</div>;

    const role = user?.rol?.toLowerCase() || 'invitado';


    return (
        <aside className="bg-surface dark:bg-neutral-950 h-screen w-64 fixed left-0 top-0 border-r border-outline-variant/10 flex flex-col p-6 space-y-4 z-50">
            <div className="flex flex-col mb-8">
                <div className="flex items-center space-x-3 mb-1">
                    <div className="w-8 h-8 bg-primary-container rounded-lg flex items-center justify-center">
                        <span
                            className="material-symbols-outlined text-on-primary-container text-xl"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                            fitness_center
                        </span>
                    </div>
                    <span className="font-headline font-extrabold text-xl tracking-tighter text-on-surface uppercase">
                        Avispero
                    </span>
                </div>
                <span className="text-[10px] font-bold text-neutral-500 ml-11 tracking-widest uppercase opacity-60">
                    Control Panel
                </span>
            </div>

            <nav className="space-y-1 flex-1">
                { role === "operativo" && (
                    <>
                        <SidebarLink
                            icon="login"
                            label="Check-in"
                            to="/access-control"
                            active={location.pathname === "/access-control"}
                        />
                        <SidebarLink
                            icon="group"
                            label="Miembros"
                            to="/members"
                            active={location.pathname === "/members"}
                        />
                        <SidebarLink
                            icon="person_add"
                            label="Registrar"
                            to="/registro"
                            active={location.pathname === "/registro"}
                        />
                        <SidebarLink
                            icon="payments"
                            label="Pagos"
                            to="/pagos"
                            active={location.pathname === "/pagos"}
                        />
                    </>
                )}

                {role === "supervisor" && (
                    <>
                        <SidebarLink
                            icon="group"
                            label="Miembros"
                            to="/members"
                            active={location.pathname === "/members"}
                        />
                        <SidebarLink
                            icon="payments"
                            label="Pagos"
                            to="/pagos"
                            active={location.pathname === "/pagos"}
                        />
                        <SidebarLink
                            icon="badge"
                            label="Personal"
                            to="/admin/gestor"
                            active={location.pathname.startsWith("/personal") || location.pathname.startsWith("/admin/personal") || location.pathname.startsWith("/admin/gestor")}
                        />
                        <SidebarLink
                            icon="settings"
                            label="Configuración"
                            to="/admin/settings"
                            active={location.pathname === "/settings" || location.pathname === "/admin/settings"}
                        />
                    </>
                )}
            </nav>

            <div className="mt-auto">
                <button className="w-full py-4 bg-primary text-on-primary font-extrabold tracking-widest text-xs rounded-xl hover:bg-primary-dim transition-all active:scale-95">
                    QUICK SCAN
                </button>
            </div>
        </aside>
    );
};

// Cambiamos 'a' por 'Link' y 'href' por 'to'
const SidebarLink = ({
    icon,
    label,
    to,
    active = false,
}: {
    icon: string;
    label: string;
    to: string;
    active?: boolean;
}) => (
    <Link
        to={to}
        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
            active
                ? "bg-primary-container text-on-primary-container font-bold shadow-sm"
                : "text-on-surface-variant hover:bg-surface-container-high"
        }`}
    >
        <span className="material-symbols-outlined text-xl">{icon}</span>
        <span className="font-body text-sm">{label}</span>
    </Link>
);
