import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/Button';
import { PasswordInput } from '../../../components/PasswordInput';

export const NuevaContrasena = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token') ?? '';

  const [nueva, setNueva] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [exito, setExito] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (nueva !== confirmar) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    if (nueva.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/users/nueva-contrasena/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, nueva_contrasena: nueva }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Ocurrió un error. Intenta de nuevo.');
        return;
      }

      setExito(true);
      setTimeout(() => navigate('/login'), 3000);
    } catch {
      setError('Error de conexión con el servidor.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="bg-[#f8f9fa] min-h-screen flex items-center justify-center p-6">
        <div className="text-center">
          <p className="text-red-500 font-semibold mb-4">Enlace inválido o expirado.</p>
          <Link to="/password-recovery" className="text-primary font-bold underline">
            Solicitar nuevo enlace
          </Link>
        </div>
      </div>
    );
  }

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
            Nueva Contraseña
          </p>
        </header>

        <div className="w-full bg-white rounded-2xl p-10 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white/60 backdrop-blur-md">

          {exito ? (
            <div className="text-center py-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <span className="material-symbols-outlined text-green-500 text-6xl mb-4">check_circle</span>
              <h2 className="font-headline text-2xl font-extrabold text-on-surface tracking-tight mb-3">
                ¡Contraseña actualizada!
              </h2>
              <p className="text-on-surface-variant text-sm font-medium opacity-80">
                Redirigiendo al inicio de sesión...
              </p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="font-headline text-2xl font-extrabold text-on-surface tracking-tight mb-2">
                  Establece tu nueva contraseña
                </h2>
                <p className="text-on-surface-variant text-sm font-medium opacity-80">
                  Elige una contraseña segura de al menos 6 caracteres.
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>

                <PasswordInput
                  label="Nueva contraseña"
                  value={nueva}
                  onChange={(e) => setNueva(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  required
                />

                <PasswordInput
                  label="Confirmar contraseña"
                  value={confirmar}
                  onChange={(e) => setConfirmar(e.target.value)}
                  placeholder="Repite tu contraseña"
                  required
                />

                {error && (
                  <p className="text-red-500 text-sm font-medium border-l-2 border-red-400 pl-3">
                    {error}
                  </p>
                )}

                <div className="pt-2">
                  <Button
                    label={isLoading ? 'Guardando...' : 'Guardar nueva contraseña'}
                    type="submit"
                    variant="primary"
                    disabled={isLoading}
                  />
                </div>
              </form>
            </>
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
