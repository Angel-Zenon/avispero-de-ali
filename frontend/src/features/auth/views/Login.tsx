import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { Button } from "../../../components/Button";
import { PasswordInput } from "../../../components/PasswordInput";
import { loginUser } from '../authService';
import { useAuth } from '../AuthContext';

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  /**
   * Maneja el envío del formulario.
   * Por ahora, redirige directamente al control de acceso.
   */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reseteamos errores previos y bloqueamos el botón
    setError(null);
    setIsLoading(true);

    try {
      // Hacemos la peticion al backend
      const response = await loginUser({ email, password });
      // obtenemos el rol de acuerdo a la decoficación de la petición
      const decoded = jwtDecode<{ rol: string }>(response.access);
      const userRol = decoded.rol.toLowerCase();

      await refreshUser();


      // dependiendo del rol lo dirijimos a cierta ruta
      if (userRol === 'supervisor' ) {
        navigate('/admin/gestor');
      } else if (userRol === 'recepcionista' || userRol === 'operativo') {
        navigate('/access-control');
      } else if (userRol === 'ejecutivo') {
        navigate('/access-control'); // todo implementar intefaces para ejecutivo
      } else {
        navigate('/access-control');
      }
    } catch (err: any) {
      // verificar si el error viene de un http 401 (sin autirozacion)
      if (err.response && err.response.status === 401) {
        setError("Correo o contraseña incorrectos. Verifique sus datos.");
      } else {
        setError("Error de conexión con el servidor. Intente más tarde.");
      }
    } finally {
      // Pase lo que pase (éxito o error), liberamos el botón
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#f8f9fa] min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Capas de fondo (Efectos visuales definidos en index.css) */}
      <div className="orbe-amarillo"></div>
      <div className="orbe-secundario"></div>

      <main className="w-full max-w-[460px] flex flex-col items-center z-10">
        
        {/* Header: Logo e Identidad del Gimnasio */}
        <header className="mb-10 text-center">
          <div className="flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-primary text-5xl mr-3">fitness_center</span>
            <span className="font-headline text-3xl font-black tracking-tighter text-primary uppercase">
              El Avispero de Alí
            </span>
          </div>
          <p className="font-headline text-on-surface-variant font-semibold tracking-wide text-sm opacity-70 uppercase">
            Portal de Acceso • Staff Only
          </p>
        </header>

        {/* Tarjeta de Login Principal */}
        <div className="w-full bg-white rounded-2xl p-10 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white/60 backdrop-blur-md">
          <div className="mb-8">
            <h2 className="font-headline text-2xl font-extrabold text-on-surface tracking-tight mb-2">
              Bienvenido de nuevo
            </h2>
            <p className="text-on-surface-variant text-sm font-medium opacity-80">
              Ingrese sus credenciales para gestionar el gimnasio.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            
            {/* Campo: Correo Institucional */}
            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-on-surface-variant mb-2 ml-1">
                Correo Institucional
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-on-surface-variant/60 text-xl group-focus-within:text-primary transition-colors">
                    mail
                  </span>
                </div>
                <input 
                  type="email"
                  className="w-full bg-surface-container-low border-2 border-transparent focus:border-primary-container/30 focus:bg-white rounded-xl py-4 pl-12 pr-4 text-on-surface font-body text-base transition-all outline-none"
                  placeholder="admin@avispero.com" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Campo: Contraseña (Componente con lógica de visibilidad interna) */}
            <PasswordInput 
              label="Contraseña" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {/*  Renderizado condicional del mensaje de error */}
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-md">
                <p className="text-red-700 text-xs font-semibold">{error}</p>
              </div>
            )}

            {/* Botón de Entrada */}
            <div className="pt-2">
              {/* Asumiendo que tu componente Button acepta una prop 'disabled', 
                  si no, modifícalo para que la acepte. */}
              <Button 
                label={isLoading ? "Verificando..." : "Iniciar Sesión"} 
                type="submit" 
                variant="primary" 
                disabled={isLoading}
              />
            </div>
          </form>

          {/* Soporte de cuenta */}
          <div className="mt-8 pt-6 border-t border-gray-50 flex justify-center">
            <Link 
              to="/password-recovery" 
              className="text-primary-dim font-bold text-xs hover:text-primary transition-all underline decoration-primary-container/40 underline-offset-4"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
        </div>

        {/* Versión del Sistema */}
        <footer className="mt-12 flex items-center space-x-3 text-on-surface-variant/30 font-bold text-[10px] tracking-[0.2em] uppercase">
          <span>Avispero OS</span>
          <span className="w-1 h-1 bg-current rounded-full"></span>
          <span>v2.4.0-Stable</span>
        </footer>
      </main>
    </div>
  );
};