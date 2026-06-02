import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BuscadorSocio } from "../../components/BuscadorSocio";
import { MetodoPago } from "../../components/MetodoPago";
import { Paginador } from "../../components/Paginador";
import type { RegistrarRenovacionPagoDTO, MetodoPagoDTO } from "./payService"; 
import { paysService } from "./payService";



export const PaymentsDashboard = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [socioSearch, setSocioSearch] = useState("");
    const [paymentMethod, setPaymentMethod] = useState<number | "">("");
    const [listaMetodos, setListaMetodos] = useState<MetodoPagoDTO[]>([]);


    const [membresiaEncontrada, setMembresiaEncontrada] = useState<any | null>(null);
    const [montoTotal, setMontoTotal] = useState<number>(0);
    const [isSearchingSocio, setIsSearchingSocio] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Estados para paginacion e historial
    const [pagos, setPagos] = useState<any[]>([]);
    const [paginaActual, setPaginaActual] = useState(1);
    const [totalRegistros, setTotalRegistros] = useState(0);

    // Efecto para traer el historial financiero con debounce
    useEffect(() => {
        const cargarHistorial = async () => {
            setIsLoading(true);
            try {
                const data = await paysService.obtenerHistorialPagos(paginaActual, searchQuery);
                setPagos(data.results || []);
                setTotalRegistros(data.count || 0);
            } catch (error) {
                console.error("Error al traer el historial financiero:", error);
            } finally {
                setIsLoading(false);
            }
        };

        const delayDebounce = setTimeout(() => {
            cargarHistorial();
        }, 400);

        return () => clearTimeout(delayDebounce);
    }, [paginaActual, searchQuery]);

    // Cargar catálogo de métodos de pago desde el backend
    useEffect(() => {
        const cargarMetodos = async () => {
            try {
                const metodosData = await paysService.obtenerMetodosPago();
                setListaMetodos(metodosData);
                if (metodosData.length > 0) {
                    setPaymentMethod(metodosData[0].id);
                }
            } catch (error) {
                console.error("Error al cargar métodos de pago:", error);
            }
        };
        cargarMetodos();
    }, []);

    const metodosOpciones = listaMetodos.map((m) => {
        const isEfectivo = m.nombre.toLowerCase().includes("efectivo") || m.id === 1;
        return {
            id: String(m.id),
            name: m.nombre,
            description: isEfectivo
                ? "Pago en mano al recepcionista"
                : "Depósito o transferencia bancaria",
            icon: isEfectivo ? "payments" : "account_balance",
        };
    });

    const resetModal = () => {
        setIsModalOpen(false);
        setSocioSearch("");
        setMembresiaEncontrada(null);
        setMontoTotal(0);
    };

    const handleBuscarSocio = async (codigoIntroducido : string) => {
        if (codigoIntroducido.trim().length !== 6) return;

        setIsSearchingSocio(true);
        try {
            const resultados = await paysService.buscarMembresiaPorCodigoSocio(codigoIntroducido.trim());

            if (resultados.length > 0 ) {
                const membresia = resultados[0];
                setMembresiaEncontrada(membresia);
                // extraemos el costo base del tipo de membresía que viene del backend
                let precioFinal = parseFloat(membresia.tipo_membresia.monto);
                // aplicamos descuento
                if (membresia.descuento) {
                    precioFinal = precioFinal * (1 - parseFloat(membresia.porcentaje_descuento));
                }
                
                setMontoTotal(precioFinal);
            } else {
                setMembresiaEncontrada(null);
                setMontoTotal(0);
            }
        } catch (error) {
            console.error("Error al buscar membresía:", error);
            setMembresiaEncontrada(null);
            setMontoTotal(0);
        } finally {
            setIsSearchingSocio(false);
        }
    };

    // Trigger auto-search when 6 digits are typed
    useEffect(() => {
        if (socioSearch.length === 6) {
            handleBuscarSocio(socioSearch);
        } else {
            setMembresiaEncontrada(null);
            setMontoTotal(0);
        }
    }, [socioSearch]);

    const handleProcesarPago = async () => {
        if (!membresiaEncontrada) return alert("Primero debes identificar un socio válido.");
        setIsLoading(true);
        try {
            await paysService.registrarRenovacion({
                membresia: membresiaEncontrada.id, // El ID de la membresía que encontramos
                metodo_pago: Number(paymentMethod)  // El ID del método (Efectivo/Tarjeta)
            });
            alert("¡Pago procesado con éxito y vigencia extendida!");
            resetModal();
            navigate('/pagos');
        } catch (error: any) {
            console.error("Error en renovación:", error.response?.data);
            let errorMsg = "No se pudo registrar la renovación en caja.";
            if (error.response?.data) {
                if (typeof error.response.data === 'string') {
                    errorMsg = error.response.data;
                } else if (typeof error.response.data === 'object') {
                    const data = error.response.data;
                    errorMsg = data.error || data.detail || Object.values(data).flat().join(" ") || errorMsg;
                }
            }
            alert(`Error al procesar cobro:\n${errorMsg}`);
        } finally {
            setIsLoading(false);
        }
    };
    return (
        <div className="p-8 space-y-8 bg-surface-lowest min-h-screen animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="font-headline font-extrabold text-5xl text-on-surface tracking-tight">
                        Pagos y Finanzas
                    </h1>
                    <p className="text-on-surface-variant font-medium mt-2">
                        Gestiona cobros y consulta el historial de
                        transacciones.
                    </p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary text-on-primary px-8 py-4 rounded-2xl font-black text-xs tracking-widest uppercase shadow-lg hover:scale-105 transition-all flex items-center space-x-3"
                >
                    <span className="material-symbols-outlined">
                        point_of_sale
                    </span>
                    <span>Nuevo Pago</span>
                </button>
            </div>

            {/* Resumen de Caja */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-outline-variant/10 shadow-sm">
                    <p className="text-[10px] font-black text-neutral-400 tracking-widest uppercase">
                        Total Recaudado Hoy
                    </p>
                    <p className="text-4xl font-black text-on-surface mt-2">
                        $2,500.00
                    </p>
                    <p className="text-xs text-green-600 font-bold mt-1">
                        3 transacciones
                    </p>
                </div>
            </div>

            {/* Historial */}
            <div className="bg-white rounded-3xl shadow-xl border border-outline-variant/5 overflow-hidden flex flex-col min-h-[400px]">
                <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-lowest/50">
                    <div className="relative flex-1 min-w-[250px] max-w-md">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                            search
                        </span>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setPaginaActual(1);
                            }}
                            placeholder="Buscar por folio o socio..."
                            className="w-full bg-surface-container-low pl-12 pr-6 py-3 rounded-full text-sm outline-none focus:ring-2 ring-primary/20 transition-all border border-transparent focus:border-primary/20"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-x-auto relative">
                    <table className="w-full text-left min-w-[800px]">
                        <thead className="bg-surface-container-lowest sticky top-0">
                            <tr>
                                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">
                                    Folio
                                </th>
                                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">
                                    Socio
                                </th>
                                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">
                                    Concepto
                                </th>
                                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">
                                    Método
                                </th>
                                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">
                                    Monto
                                </th>
                                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase">
                                    Fecha
                                </th>
                                <th className="p-6 text-[10px] font-black tracking-widest text-neutral-400 uppercase text-center">
                                    Acciones
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/5">
                            {isLoading && pagos.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="p-12 text-center">
                                        <div className="flex flex-col items-center justify-center space-y-3">
                                            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                                            <p className="text-sm text-gray-500 font-medium">Cargando transacciones...</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : pagos.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="p-12 text-center text-sm text-neutral-400 font-medium">
                                        No se encontraron transacciones en esta página.
                                    </td>
                                </tr>
                            ) : (
                                pagos.map((tx) => (
                                    <tr
                                        key={tx.id}
                                        className="hover:bg-surface-container-low transition-colors group"
                                    >
                                        <td className="p-6 text-sm text-neutral-500 font-mono">
                                            PM-{String(tx.id).padStart(3, "0")}
                                        </td>
                                        <td className="p-6 font-bold text-on-surface">
                                            {tx.membresia.cliente.nombres} {tx.membresia.cliente.apellido_paterno}
                                        </td>
                                        <td className="p-6 text-sm">
                                            Membresía {tx.membresia.tipo_membresia.nombre}
                                        </td>
                                        <td className="p-6 text-sm">{tx.metodo_pago.nombre}</td>
                                        <td className="p-6 font-bold text-on-surface">
                                            ${parseFloat(tx.monto_cobrado).toFixed(2)}
                                        </td>
                                        <td className="p-6 text-sm text-neutral-500">
                                            {tx.fecha_pago}
                                        </td>
                                        <td className="p-6 text-center">
                                            <button
                                                onClick={() => navigate("/recibo", { state: { membresia: tx.membresia } })}
                                                className="bg-surface-variant px-3 py-2 rounded-lg hover:bg-primary hover:text-white transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-2 mx-auto"
                                            >
                                                <span className="material-symbols-outlined text-sm">
                                                    print
                                                </span>{" "}
                                                Imprimir
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Controles de Paginación */}
                <Paginador
                    paginaActual={paginaActual}
                    totalRegistros={totalRegistros}
                    registrosPorPagina={10}
                    onCambiarPagina={(page) => setPaginaActual(page)}
                />
            </div>

            {/* Modal de Nuevo Pago */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-300">
                    <div className="bg-white rounded-3xl shadow-2xl border border-outline-variant/10 w-full max-w-2xl flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
                        {/* Header */}
                        <div className="bg-white border-b border-outline-variant/10 px-6 py-4 flex items-center justify-between sticky top-0 z-10 rounded-t-3xl">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                                    <span className="material-symbols-outlined text-white text-xl">
                                        point_of_sale
                                    </span>
                                </div>
                                <div>
                                    <h2 className="text-xl font-black font-headline text-on-surface leading-tight text-black">
                                        Procesar Nuevo Cobro
                                    </h2>
                                    <p className="text-xs text-neutral-400 font-medium">
                                        Registra el pago de membresía de un
                                        socio
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-all text-neutral-400 hover:text-on-surface"
                            >
                                <span className="material-symbols-outlined">
                                    close
                                </span>
                            </button>
                        </div>

                        {/* Body (scrollable) */}
                        <div className="p-6 space-y-6 overflow-y-auto text-black">
                            {/* Sección 1: Identificar Socio */}
                            <section className="bg-surface-lowest rounded-2xl p-4 border border-outline-variant/10">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center">
                                        1
                                    </span>
                                    <h3 className="font-bold text-on-surface text-sm">
                                        Identificar Socio
                                    </h3>
                                </div>
                                <BuscadorSocio
                                    value={socioSearch}
                                    onChange={setSocioSearch}
                                    label=""
                                />
                                {(isSearchingSocio || membresiaEncontrada || socioSearch.length === 6) && (
                                    <div className="mt-3 flex items-center gap-2 text-sm animate-in fade-in duration-200">
                                        {isSearchingSocio ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                                <span className="text-gray-500 font-medium">Buscando membresía...</span>
                                            </>
                                        ) : membresiaEncontrada ? (
                                            <div className="flex flex-col gap-1 w-full bg-green-50 text-green-700 border border-green-100 p-3 rounded-xl">
                                                <div className="flex items-center gap-1.5 font-bold">
                                                    <span className="material-symbols-outlined text-base">check_circle</span>
                                                    <span>Socio: {membresiaEncontrada.cliente.nombres} {membresiaEncontrada.cliente.apellido_paterno}</span>
                                                </div>
                                                <div className="text-xs text-green-600 font-medium pl-5">
                                                    Plan Activo: {membresiaEncontrada.tipo_membresia.nombre} | Vence: {membresiaEncontrada.fecha_vencimiento}
                                                </div>
                                            </div>
                                        ) : socioSearch.length === 6 ? (
                                            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold bg-red-50 text-red-700 border border-red-100">
                                                <span className="material-symbols-outlined text-base">error</span>
                                                <span>Socio o membresía activa no encontrada</span>
                                            </div>
                                        ) : null}
                                    </div>
                                )}
                            </section>

                            {/* Sección 2: Método de Pago */}
                            <section className="bg-surface-lowest rounded-2xl p-4 border border-outline-variant/10">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center">
                                        2
                                    </span>
                                    <h3 className="font-bold text-on-surface text-sm">
                                        Método de Pago
                                    </h3>
                                </div>
                                <MetodoPago
                                    selectedMethod={String(paymentMethod)}
                                    onChange={(val) => setPaymentMethod(val ? Number(val) : "")}
                                    methods={metodosOpciones}
                                    label=""
                                />
                            </section>
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t border-outline-variant/10 flex flex-col md:flex-row items-center justify-between gap-4 bg-surface-container-lowest/50 rounded-b-3xl">
                            {/* Resumen de cobro */}
                            <div className="flex items-center gap-6 self-start md:self-auto">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                        Total a cobrar
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <p className="text-2xl font-black text-on-surface text-black">
                                            $
                                            {montoTotal.toLocaleString("es-MX", {
                                                minimumFractionDigits: 2,
                                            })}
                                        </p>
                                        {membresiaEncontrada?.descuento && (
                                            <p className="text-sm text-neutral-400 line-through">
                                                $
                                                {parseFloat(membresiaEncontrada.tipo_membresia.monto).toLocaleString("es-MX", {
                                                    minimumFractionDigits: 2,
                                                })}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Acciones */}
                            <div className="flex items-center gap-3 shrink-0 w-full md:w-auto justify-end">
                                <button
                                    onClick={resetModal}
                                    className="px-5 py-2.5 font-bold text-sm text-gray-500 hover:text-gray-800 transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleProcesarPago}
                                    disabled={isLoading || isSearchingSocio || !membresiaEncontrada}
                                    className="bg-primary text-on-primary px-6 py-2.5 rounded-xl font-black text-sm flex items-center gap-2 hover:opacity-90 shadow-lg shadow-primary/30 transition-all hover:scale-105 disabled:opacity-50"
                                >
                                    <span className="material-symbols-outlined text-xl">
                                        point_of_sale
                                    </span>
                                    {isLoading ? "Procesando..." : "Procesar Pago"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
