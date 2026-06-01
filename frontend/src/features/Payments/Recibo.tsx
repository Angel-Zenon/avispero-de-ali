import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { paysService } from './payService';

interface ReciboProps {
  membresia?: any;
}

export const Recibo = ({ membresia: propMembresia }: ReciboProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSendingMail, setIsSendingMail] = useState(false);

  // Intentamos obtener membresía desde la prop o desde el location state
  const membresia = propMembresia || location.state?.membresia;

  if (!membresia) {
    return (
      <main className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-surface-lowest">
        <div className="text-center p-8 bg-white rounded-3xl border border-outline-variant/10 shadow-sm max-w-sm w-full">
          <div className="w-12 h-12 bg-error/10 text-error rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined">error</span>
          </div>
          <p className="text-on-surface font-bold mb-4">No se encontraron datos del recibo.</p>
          <button 
            onClick={() => navigate('/pagos')} 
            className="bg-primary text-on-primary px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:opacity-90 transition-all active:scale-95"
          >
            Volver a Pagos
          </button>
        </div>
      </main>
    );
  }

  const nombres = membresia.cliente?.nombres || "Socio";
  const apellido = membresia.cliente?.apellido_paterno || "";
  const fullSocioName = `${nombres} ${apellido}`.trim();
  const codigoCliente = membresia.cliente?.codigo_cliente || "N/A";
  const planNombre = membresia.tipo_membresia?.nombre || "Membresía";
  const transaccionId = membresia.id || "N/A";
  
  const fechaPago = new Date().toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const getMontoTotal = () => {
    const base = parseFloat(membresia.tipo_membresia?.monto || "0");
    if (membresia.descuento) {
      const desc = parseFloat(membresia.porcentaje_descuento || "0");
      return base - (base * desc);
    }
    return base;
  };
  
  const totalPagado = getMontoTotal();

  const handleEnviarComprobante = async () => {
    setIsSendingMail(true);
    try {
      await paysService.enviarComprobante(membresia.id);
      alert("Comprobante enviado exitosamente por correo electrónico.");
    } catch (error: any) {
      const errorMsg = error.response?.data?.error || "Ocurrió un error al enviar el correo.";
      alert(`Error: ${errorMsg}`);
    } finally {
      setIsSendingMail(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-surface-lowest relative overflow-hidden animate-in fade-in duration-500">
      {/* Backdrop Circle for Visual Depth */}
      <div className="absolute top-[-10%] right-[-5%] w-[40rem] h-[40rem] bg-yellow-400/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[30rem] h-[30rem] bg-yellow-500/5 rounded-full blur-[80px] pointer-events-none"></div>
      
      <div className="relative w-full max-w-md z-10">
        {/* Digital Receipt Container */}
        <div className="bg-surface-container-lowest rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-high">
          
          {/* Header Status Area */}
          <div className="px-8 pt-10 pb-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-tertiary/10 text-tertiary mb-6">
              <span className="material-symbols-outlined text-4xl animate-bounce" style={{ fontVariationSettings: '"wght" 600' }}>check_circle</span>
            </div>
            <h1 className="font-headline text-2xl font-extrabold tracking-tight text-on-surface mb-1">Recibo de Operación</h1>
            <p className="text-on-surface-variant text-sm font-medium">Transacción completada exitosamente</p>
          </div>

          {/* Tonal Stack: Receipt Body */}
          <div className="mx-4 mb-4 p-8 rounded-[1.5rem] bg-surface-container-low relative">
            {/* Faux Perforation Line */}
            <div className="absolute top-0 left-0 right-0 flex justify-between px-6 -translate-y-1/2">
              <div className="w-3 h-3 rounded-full bg-surface-lowest shadow-inner"></div>
              <div className="w-3 h-3 rounded-full bg-surface-lowest shadow-inner"></div>
              <div className="w-3 h-3 rounded-full bg-surface-lowest shadow-inner"></div>
              <div className="w-3 h-3 rounded-full bg-surface-lowest shadow-inner"></div>
              <div className="w-3 h-3 rounded-full bg-surface-lowest shadow-inner"></div>
              <div className="w-3 h-3 rounded-full bg-surface-lowest shadow-inner"></div>
            </div>

            {/* Member Info */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-full bg-primary/20 ring-4 ring-white flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-2xl">person</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-on-surface-variant mb-0.5">Socio</span>
                <h2 className="font-headline font-bold text-lg leading-tight text-black">{fullSocioName}</h2>
              </div>
            </div>

            {/* Transaction Details Table */}
            <div className="space-y-5">
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-medium text-on-surface-variant">ID de Socio</span>
                <span className="text-sm font-bold text-primary">{codigoCliente}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-medium text-on-surface-variant">Plan</span>
                <span className="text-sm font-bold text-on-surface">{planNombre}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-medium text-on-surface-variant">ID de Transacción</span>
                <span className="text-sm font-mono text-on-surface">#{transaccionId}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-medium text-on-surface-variant">Fecha</span>
                <span className="text-sm font-medium text-on-surface">{fechaPago}</span>
              </div>

              {/* Dividerless Separation through Tonal Shift */}
              <div className="pt-5 mt-5 border-t border-dashed border-outline-variant/30">
                <div className="flex justify-between items-center">
                  <span className="font-headline font-bold text-on-surface">Total Pagado</span>
                  <span className="font-headline font-extrabold text-2xl text-on-surface tracking-tighter">
                    ${totalPagado.toLocaleString("es-MX", { minimumFractionDigits: 2 })} MXN
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions Area */}
          <div className="px-8 pb-10 pt-4 space-y-4">
            <div className="grid grid-cols-5 gap-3">
              <button 
                onClick={handleEnviarComprobante}
                disabled={isSendingMail}
                className="col-span-4 bg-gradient-to-br from-[#ffd709] to-[#efc900] text-[#5b4b00] font-headline font-bold py-4 rounded-xl shadow-[0_10px_20px_rgba(255,215,9,0.2)] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSendingMail ? "Enviando..." : "Mandar comprobante"}
              </button>
              <button 
                onClick={handleEnviarComprobante}
                disabled={isSendingMail}
                className="col-span-1 bg-surface-container-high text-on-surface hover:bg-surface-variant flex items-center justify-center rounded-xl active:scale-90 transition-all disabled:opacity-50"
              >
                <span className="material-symbols-outlined">{isSendingMail ? "sync" : "mail"}</span>
              </button>
            </div>
            <button 
              onClick={() => navigate('/pagos')}
              className="w-full py-4 text-on-surface-variant font-bold text-sm hover:text-on-surface transition-colors flex items-center justify-center gap-2 group text-black"
            >
              Terminar y volver
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Contextual Information */}
        <div className="mt-8 flex justify-center items-center gap-6 opacity-60">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">verified_user</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Secure Checkout</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">cloud_done</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Synced to Cloud</span>
          </div>
        </div>
      </div>
    </main>
  );
};
