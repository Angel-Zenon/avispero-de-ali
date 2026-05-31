import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "../../../components/Button";

export const PasswordRecovery = () => {
  const [email, setEmail] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:8000/api/users/recuperar-contrasena/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || "Ocurrió un error. Intenta de nuevo.");
        return;
      }

      setIsSent(true);
    } catch {
      setError("Error de conexión con el servidor. Intenta más tarde.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#f8f9fa] min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">

      <div className="orbe-amarillo"></div>
      <div className="orbe-secundario"></div>

      <main className="w-full max-w-[460px] flex flex-col items-center z-10 animate-in fade-in zoom-in duration-500">

        <header className="mb-10 text-center">
          <div className="flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-primary text-5xl mr-3">fitness_center</span>
            <span className="font-headline text-3xl font-black tracking-tighter text-primary uppercase">
              El Avispero de Alí
            </span>
          </div>
          <p className="font-headline text-on-surface-variant font-semibold tracking-wide text-sm opacity-70 uppercase">
            Recuperación de Acceso
          </p>
        </header>

        <div className="w-full bg-white rounded-2xl p-10 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white/60 backdrop-blur-md">

          {!isSent ? (
            <>
              <div className="mb-8">
                <h2 className="font-headline text-2xl font-extrabold text-on-surface tracking-tight mb-2">
                  ¿Olvidaste tu contraseña?
                </h2>
                <p className="text-on-surface-variant text-sm font-medium opacity-80">
                  Ingresa tu correo institucional y te enviaremos una nueva contraseña temporal.
                </p>
              </div>

              <form className="space-y-6" onSubmit={handleRecovery}>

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
                      placeholder="correo@avispero.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-red-500 text-sm font-medium border-l-2 border-red-400 pl-3">
                    {error}
                  </p>
                )}

                <div className="pt-2">
                  <Button
                    label={isLoading ? "Enviando..." : "Enviar Instrucciones"}
                    type="submit"
                    variant="primary"
                    disabled={isLoading}
                  />
                </div>
              </form>
            </>
          ) : (
            <div className="text-center py-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <span className="material-symbols-outlined text-green-500 text-6xl mb-4">check_circle</span>
              <h2 className="font-headline text-2xl font-extrabold text-on-surface tracking-tight mb-4">
                Revisa tu correo
              </h2>
              <p className="text-on-surface-variant text-sm font-medium opacity-80 mb-8">
                Si <span className="font-bold text-on-surface">{email}</span> está registrado, recibirás una nueva contraseña temporal en unos momentos.
              </p>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-50 flex justify-center">
            <Link
              to="/login"
              className="text-primary-dim font-bold text-xs hover:text-primary transition-all underline decoration-primary-container/40 underline-offset-4 flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">arrow_back</span>
              Volver al inicio de sesión
            </Link>
          </div>
        </div>

      </main>
    </div>
  );
};
