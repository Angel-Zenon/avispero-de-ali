import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getClienteByCodigo } from "../Members/membersService";
import type { Cliente } from "../Members/membersService";
import { accessService } from "./accesService";

type ValidationStatus = 'idle' | 'success' | 'error' | 'loading';

export const AccessControl = () => {
  const navigate = useNavigate();
  const [displayCode, setDisplayCode] = useState("");
  const [statusMessage, setStatusMessage] = useState("ESPERANDO IDENTIFICACIÓN...");
  const [status, setStatus] = useState<ValidationStatus>('idle');
  const [validatedSocio, setValidatedSocio] = useState<Cliente | null>(null);
  
  const MAX_ID_LENGTH = 6;

  // --- Temporizador de 10 segundos para restablecer el estado ---
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (status === 'success' || status === 'error') {
      timer = setTimeout(() => {
        setStatus('idle'); // Regresa a "Esperando identificación..."
        setStatusMessage("ESPERANDO IDENTIFICACIÓN...");
        setDisplayCode(""); // Limpia el input para el siguiente socio
        setValidatedSocio(null);
      }, 15000);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [status]);

  const handleKeyClick = (num: string) => {
    if (displayCode.length < 6) setDisplayCode(prev => prev + num);
  };

  const handlePhysicalKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const allowedKeys = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter'];
    if (allowedKeys.includes(e.key)) {
      if (e.key === 'Enter') handleValidateAccess();
      return;
    }
    if (!/^[0-9]$/.test(e.key) || displayCode.length >= MAX_ID_LENGTH) e.preventDefault();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    setDisplayCode(value.slice(0, MAX_ID_LENGTH));
  };

  const handleDelete = () => {
    setDisplayCode(prev => prev.slice(0, -1));
  };

  const handleClear = () => setDisplayCode('');

  const handleValidateAccess = async () => {
    if (displayCode.length < 4) return;

    setStatus('loading');
    setStatusMessage("VALIDANDO...");
    setValidatedSocio(null);

    try {
      // 1. Buscamos al cliente por su código de 6 dígitos (S-10023 o 10023)
      const cliente = await getClienteByCodigo(displayCode);
      
      // 2. Intentamos registrar la asistencia usando su ID interno (id: 45)
      await accessService.registrarAsistencia({
        cliente: cliente.id 
      });

      // ÉXITO: Membresía vigente y registro guardado
      setValidatedSocio(cliente);
      setStatus('success');
      setStatusMessage(`¡BIENVENIDO, ${cliente.nombres.toUpperCase()}!`);
      alert("ACCESO AUTORIZADO");
      handleClear();

    } catch (error: any) {
      setStatus('error');
      // ERROR: Cliente no encontrado o Membresía vencida (Error 400 de Django)
      const errorMsg = error.response?.data?.cliente?.[0] || error.response?.data?.error || "ERROR DE ACCESO";
      setStatusMessage(errorMsg.toUpperCase());
      alert(`DENEGADO: ${errorMsg}`);
    }
  };

  // Determinar dinámicamente el color de fondo de la columna derecha
  const getRightColBg = () => {
    const msg = statusMessage.toUpperCase();
    if (msg.includes("BIENVENIDO") || status === 'success') {
      return "bg-green-600 text-white";
    }
    if (msg.includes("DENEGADO") || msg.includes("VENCIDA") || msg.includes("ERROR") || msg.includes("NO ENCONTRADO") || status === 'error') {
      return "bg-red-600 text-white";
    }
    return "bg-surface text-on-surface";
  };

  return (
    <div className="flex flex-1 h-full overflow-hidden">

      {/* COLUMNA IZQUIERDA */}
      <section className="flex-1 bg-white p-12 flex flex-col justify-center max-w-2xl border-r border-outline-variant/10">
        <div className="mb-8">
          <h1 className="font-headline font-extrabold text-5xl text-on-surface tracking-tight leading-none mb-4">
            Acceso al Gimnasio
          </h1>
          <p className="text-on-surface-variant font-body text-lg">
            Ingresa tu ID de socio o usa el teclado numérico.
          </p>
        </div>

        <div className="space-y-6 flex flex-col">
          <div className="relative border-b-2 border-primary-container py-4">
            <label className="absolute -top-2 left-0 text-[10px] font-bold text-primary tracking-widest uppercase">
              MEMBER IDENTIFICATION
            </label>
            <input
              className="w-full bg-transparent border-none focus:ring-0 text-5xl font-headline font-bold text-on-surface tracking-[0.2em] placeholder-surface-variant/30 outline-none"
              type="text"
              value={displayCode}
              onChange={handleInputChange}
              onKeyDown={handlePhysicalKey}
              placeholder="000000"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-[280px] mx-auto pt-2">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0"].map((key, index) => (
              key === "" ? <div key={index} /> : (
                <button
                  key={index}
                  onClick={() => handleKeyClick(key)}
                  className="h-16 w-16 flex items-center justify-center text-xl font-bold font-headline bg-surface-container-low rounded-xl hover:bg-primary-container text-black transition-all active:scale-95 shadow-sm"
                >
                  {key}
                </button>
              )
            ))}
            <button
              onClick={handleDelete}
              className="h-16 w-16 flex items-center justify-center bg-surface-container-high rounded-xl hover:bg-error-container hover:text-white transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-2xl text-black hover:text-white">backspace</span>
            </button>
          </div>

          <div className="pt-4">
            <button
              onClick={handleValidateAccess}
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

      {/* COLUMNA DERECHA */}
      <section className={`flex-1 flex flex-col p-12 space-y-12 overflow-y-auto transition-colors duration-300 ${getRightColBg()}`}>

        {/* ESTADO IDLE */}
        {status === 'idle' && (
          <div className="flex flex-col items-center justify-center h-full space-y-8 animate-in fade-in duration-500">
            <div className="text-center opacity-30">
              <span className="material-symbols-outlined text-8xl mb-4">qr_code_scanner</span>
              <p className="font-headline font-bold text-xl uppercase tracking-widest">{statusMessage}</p>
            </div>
            <div className="w-full max-w-md pt-8 border-t border-outline-variant/10">
              <button
                onClick={() => navigate('/registro')}
                className="w-full group bg-white border-2 border-dashed border-primary/30 hover:border-primary hover:bg-primary/5 p-8 rounded-3xl transition-all flex flex-col items-center space-y-3"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary">person_add</span>
                </div>
                <div className="text-center">
                  <p className="text-sm font-black text-on-surface uppercase tracking-widest">¿Cliente Nuevo?</p>
                  <p className="text-xs text-on-surface-variant font-medium">Registrar nuevo cliente en el sistema</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* ESTADO LOADING */}
        {status === 'loading' && (
          <div className="flex flex-col items-center justify-center h-full space-y-4 animate-in fade-in duration-300">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            <p className="font-headline font-bold text-xl uppercase tracking-widest">{statusMessage}</p>
          </div>
        )}

        {/* ESTADO SUCCESS */}
        {status === 'success' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            {/* Ficha de Identificación */}
            <div className="relative bg-white rounded-2xl p-8 border-l-8 border-tertiary shadow-xl mb-6 text-black">
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface shadow-md">
                      <img alt="Member" src={`https://ui-avatars.com/api/?name=${validatedSocio ? encodeURIComponent(validatedSocio.nombres + '+' + validatedSocio.apellido_paterno) : 'Socio'}&background=e3fd74&color=516000&bold=true`} />
                    </div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 bg-tertiary text-white rounded-full flex items-center justify-center ring-4 ring-white">
                      <span className="material-symbols-outlined text-sm">check</span>
                    </div>
                  </div>
                  <div>
                    <span className="bg-tertiary-container text-on-tertiary-container text-[10px] font-black px-2 py-0.5 rounded-full tracking-widest uppercase">
                      Membresía Activa
                    </span>
                    <h2 className="font-headline font-extrabold text-3xl text-on-surface mt-2 text-black">
                      ¡Bienvenido, {validatedSocio ? validatedSocio.nombres : 'Socio'}!
                    </h2>
                    <p className="text-on-surface-variant text-sm font-medium text-gray-500">
                      Socio #{validatedSocio?.codigo_cliente || displayCode} • CURP: {validatedSocio?.curp}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-neutral-400 tracking-widest uppercase mb-1">Estatus del Acceso</p>
                  <p className="font-headline font-bold text-tertiary">AUTORIZADO</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface p-4 rounded-xl border border-outline-variant/10">
                  <p className="text-[10px] font-bold text-neutral-400 tracking-widest uppercase mb-1">Estatus</p>
                  <p className="text-3xl font-headline font-extrabold text-tertiary">Activo</p>
                </div>
                <div className="bg-surface p-4 rounded-xl border border-outline-variant/10">
                  <p className="text-[10px] font-bold text-neutral-400 tracking-widest uppercase mb-1">Contacto de Emergencia</p>
                  <p className="text-sm font-headline font-bold text-on-surface text-black">{validatedSocio?.telefono_emergencia || 'No registrado'}</p>
                </div>
              </div>
            </div>

            {/* BOTÓN EXTRA */}
            <button
              onClick={() => navigate('/registro')}
              className="w-full bg-white border border-outline-variant/20 hover:border-primary/50 p-4 rounded-xl transition-all flex items-center justify-center space-x-3 shadow-sm hover:shadow-md group text-black"
            >
              <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">person_add</span>
              <span className="text-xs font-black text-on-surface uppercase tracking-widest text-black">Añadir Nuevo Socio / Acompañante</span>
            </button>
          </div>
        )}

        {/* ESTADO ERROR */}
        {status === 'error' && (
          <div className="relative bg-white rounded-2xl p-8 border-l-8 border-[#a67c6d] shadow-xl animate-in zoom-in-95 duration-200 text-black">
            <div className="flex items-center space-x-6 mb-8">
              <div className="w-24 h-24 rounded-full bg-[#f8f1ee] flex items-center justify-center text-[#a67c6d]">
                <span className="material-symbols-outlined text-5xl">person_off</span>
              </div>
              <div>
                <span className="bg-[#d4b0a2] text-white text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase">
                  Acceso Denegado
                </span>
                <h2 className="font-headline font-extrabold text-4xl text-[#6b6b6b] mt-2 leading-tight">
                  {statusMessage}
                </h2>
              </div>
            </div>

            {/* BOTONES RESTAURADOS */}
            <div className="flex space-x-4">
              <button
                onClick={() => navigate('/registro')}
                className="flex-1 py-4 bg-[#e5e7e7] rounded-xl text-[11px] font-black tracking-widest text-[#5a5c5c] hover:bg-surface-variant transition-colors uppercase text-black"
              >
                Registrar Socio
              </button>
              <button
                onClick={() => {
                  setStatus('idle');
                  setStatusMessage("ESPERANDO IDENTIFICACIÓN...");
                  setDisplayCode("");
                }}
                className="flex-1 py-4 bg-primary text-on-primary rounded-xl font-black tracking-widest text-[11px] uppercase shadow-lg hover:bg-primary-dim transition-all flex items-center justify-center space-x-2 text-black"
              >
                <span className="material-symbols-outlined text-lg">sync</span>
                <span>Reintentar</span>
              </button>
            </div>
          </div>
        )}

        <div className="mt-auto self-end">
          <div className="bg-white/50 backdrop-blur-md p-4 rounded-xl flex items-center space-x-4 border border-outline-variant/20">
            <div className="w-3 h-3 bg-tertiary rounded-full animate-ping"></div>
            <p className="text-[10px] font-bold text-neutral-500 tracking-widest uppercase">SCANNER STATUS: ONLINE</p>
          </div>
        </div>
      </section>
    </div>
  );
};