import { MainLayout } from "../../components/MainLayout";
import { useState } from "react";

// Definimos los posibles estados de la vista derecha
type ValidationStatus = 'idle' | 'success' | 'error' | 'loading';

export const AccessControl = () => {
  const [pin, setPin] = useState("");
  const [status, setStatus] = useState<ValidationStatus>('idle');
  const MAX_ID_LENGTH = 6;

  // Datos simulados (Esto vendrá de PostgreSQL después)
  const mockMember = {
    id: "88234",
    name: "Ivan",
    plan: "Premium",
    daysLeft: 142,
    workoutsThisMonth: 12,
    lastVisit: "Hace 2 días"
  };

  const handleKeyPress = (num: string) => {
    if (pin.length < MAX_ID_LENGTH) setPin(prev => prev + num);
  };

  const handlePhysicalKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const allowedKeys = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter'];
    if (allowedKeys.includes(e.key)) {
      if (e.key === 'Enter') handleValidate();
      return;
    };
    if (!/^[0-9]$/.test(e.key) || pin.length >= MAX_ID_LENGTH) e.preventDefault();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    setPin(value.slice(0, MAX_ID_LENGTH));
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
  };

  // FUNCIÓN PRINCIPAL DE VALIDACIÓN
  const handleValidate = () => {
    if (!pin) return;

    setStatus('loading');

    // Simulamos una petición al servidor
    setTimeout(() => {
      if (pin === mockMember.id) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    }, 800);
  };

  return (
    <MainLayout>
      <div className="flex-1 flex overflow-hidden">

        {/* COLUMNA IZQUIERDA: Entrada de datos (Compacta y Centrada) */}
        <section className="flex-1 bg-white p-12 flex flex-col justify-center max-w-2xl border-r border-outline-variant/10">

          {/* Encabezado */}
          <div className="mb-8"> {/* Reduje el margen de mb-12 a mb-8 */}
            <h1 className="font-headline font-extrabold text-5xl text-on-surface tracking-tight leading-none mb-4">
              Acceso al Gimnasio
            </h1>
            <p className="text-on-surface-variant font-body text-lg">
              Ingresa tu ID de socio o usa el teclado numérico.
            </p>
          </div>

          <div className="space-y-6 flex flex-col">
            {/* Input de ID */}
            <div className="relative border-b-2 border-primary-container py-4">
              <label className="absolute -top-2 left-0 text-[10px] font-bold text-primary tracking-widest uppercase">
                MEMBER IDENTIFICATION
              </label>
              <input
                className="w-full bg-transparent border-none focus:ring-0 text-5xl font-headline font-bold text-on-surface tracking-[0.2em] placeholder-surface-variant/30 outline-none"
                type="text"
                value={pin}
                onChange={handleInputChange}
                onKeyDown={handlePhysicalKey}
                placeholder="000000"
                autoFocus
              />
            </div>

            {/* Teclado Numérico (Tamaño optimizado h-16) */}
            <div className="grid grid-cols-3 gap-3 max-w-[280px] mx-auto pt-2">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0"].map((key, index) => (
                key === "" ? <div key={index} /> : (
                  <button
                    key={index}
                    onClick={() => handleKeyPress(key)}
                    className="h-16 w-16 flex items-center justify-center text-xl font-bold font-headline bg-surface-container-low rounded-xl hover:bg-primary-container transition-all active:scale-95 shadow-sm"
                  >
                    {key}
                  </button>
                )
              ))}
              <button
                onClick={handleDelete}
                className="h-16 w-16 flex items-center justify-center bg-surface-container-high rounded-xl hover:bg-error-container hover:text-white transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-2xl">backspace</span>
              </button>
            </div>

            {/* Botón de Acción Principal */}
            <div className="pt-4">
              <button
                onClick={handleValidate}
                disabled={status === 'loading'}
                className="w-full bg-primary text-on-primary font-headline font-extrabold text-xl py-5 rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center space-x-3 disabled:opacity-50"
              >
                <span className="material-symbols-outlined">
                  {status === 'loading' ? 'sync' : 'verified_user'}
                </span>
                <span>{status === 'loading' ? 'Buscando...' : 'Validar Acceso'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* COLUMNA DERECHA: Resultados Dinámicos */}
        <section className="flex-1 bg-surface flex flex-col p-12 space-y-12 overflow-y-auto">

          {status === 'idle' && (
            <div className="text-center opacity-30 mt-20">
              <span className="material-symbols-outlined text-8xl mb-4">qr_code_scanner</span>
              <p className="font-headline font-bold text-xl uppercase tracking-widest">Esperando identificación...</p>
            </div>
          )}

          {status === 'success' && (
            <div className="relative bg-white rounded-2xl p-8 border-l-8 border-tertiary shadow-xl animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center space-x-6">
                  {/* Foto de perfil */}
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface shadow-md">
                      <img alt="Member" src="https://ui-avatars.com/api/?name=Ivan+Socio&background=e3fd74&color=516000&bold=true" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 bg-tertiary text-white rounded-full flex items-center justify-center ring-4 ring-white">
                      <span className="material-symbols-outlined text-sm">check</span>
                    </div>
                  </div>

                  {/* Información Principal */}
                  <div>
                    <span className="bg-tertiary-container text-on-tertiary-container text-[10px] font-black px-2 py-0.5 rounded-full tracking-widest uppercase">
                      Membresía Activa
                    </span>
                    <h2 className="font-headline font-extrabold text-3xl text-on-surface mt-2">
                      ¡Bienvenido de vuelta, {mockMember.name}!
                    </h2>
                    <p className="text-on-surface-variant text-sm font-medium">
                      Socio #{mockMember.id}-X • Plan {mockMember.plan}
                    </p>
                  </div>
                </div>

                {/* Última Visita (Alineado a la derecha como en tu imagen) */}
                <div className="text-right">
                  <p className="text-[10px] font-bold text-neutral-400 tracking-widest uppercase mb-1">ÚLTIMA VISITA</p>
                  <p className="font-headline font-bold text-on-surface">{mockMember.lastVisit}</p>
                </div>
              </div>

              {/* Estadísticas */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface p-4 rounded-xl border border-outline-variant/10">
                  <p className="text-[10px] font-bold text-neutral-400 tracking-widest uppercase mb-1">DÍAS RESTANTES</p>
                  <p className="text-3xl font-headline font-extrabold text-on-surface">{mockMember.daysLeft}</p>
                </div>
                <div className="bg-surface p-4 rounded-xl border border-outline-variant/10">
                  <p className="text-[10px] font-bold text-neutral-400 tracking-widest uppercase mb-1">ENTRENAMIENTOS ESTE MES</p>
                  <p className="text-3xl font-headline font-extrabold text-on-surface">{mockMember.workoutsThisMonth}</p>
                </div>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="relative bg-white rounded-2xl p-8 border-l-8 border-[#a67c6d] shadow-xl animate-in zoom-in-95 duration-200">
              <div className="flex items-center space-x-6 mb-8">
                {/* Icono de Usuario No Encontrado */}
                <div className="w-24 h-24 rounded-full bg-[#f8f1ee] flex items-center justify-center text-[#a67c6d]">
                  <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 0" }}>
                    person_off
                  </span>
                </div>

                <div>
                  <span className="bg-[#d4b0a2] text-white text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase">
                    Acceso Denegado
                  </span>
                  <h2 className="font-headline font-extrabold text-4xl text-[#6b6b6b] mt-2 leading-tight">
                    Usuario No Encontrado
                  </h2>
                  <p className="text-on-surface-variant text-sm font-medium mt-1">
                    El ID ingresado no corresponde a ningún socio activo.
                  </p>
                </div>
              </div>

              {/* Botones de Acción Estilo Minimalista */}
              <div className="flex space-x-4">
                <button className="flex-1 py-4 bg-[#e5e7e7] rounded-full text-[11px] font-black tracking-widest text-[#5a5c5c] hover:bg-surface-variant transition-colors uppercase">
                  Recuperar ID Socio
                </button>
                <button className="flex-1 py-4 bg-[#e5e7e7] rounded-full text-[11px] font-black tracking-widest text-[#5a5c5c] hover:bg-surface-variant transition-colors uppercase">
                  Nuevo Registro
                </button>
              </div>
            </div>
          )}

          {/* Scanner Status Footer */}
          <div className="mt-auto self-end">
            <div className="bg-white/50 backdrop-blur-md p-4 rounded-xl flex items-center space-x-4 border border-outline-variant/20">
              <div className="w-3 h-3 bg-tertiary rounded-full animate-ping"></div>
              <p className="text-[10px] font-bold text-neutral-500 tracking-widest uppercase">SCANNER STATUS: ONLINE</p>
            </div>
          </div>
        </section>

      </div>
    </MainLayout>
  );
};