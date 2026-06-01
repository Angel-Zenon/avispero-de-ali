import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BuscadorSocio } from "../../components/BuscadorSocio";
import { PlanesReciclados } from "../../components/PlanesReciclados";
import { MetodoPago } from "../../components/MetodoPago";
import { CheckboxDescuento } from "../../components/CheckboxDescuento";
import { InputDescuento } from "../../components/InputDescuento";
import { paysService } from "./payService";
import type { TipoMembresiaDTO, MetodoPagoDTO } from "./payService";
import { Recibo } from "./Recibo";

export const NuevoPago = () => {
    // Estados de datos dinámicos del Backend
    const [listaPlanes, setListaPlanes] = useState<TipoMembresiaDTO[]>([]);
    const [listaMetodos, setListaMetodos] = useState<MetodoPagoDTO[]>([]);
    const navigate = useNavigate();
    const location = useLocation();
    const [socioSearch, setSocioSearch] = useState("");
    const [plan, setPlan] = useState<number | "">(""); // aqui se guardara el tipo de mebresia
    const [paymentMethod, setPaymentMethod] = useState<number | "">("");
    const [applyDiscount, setApplyDiscount] = useState(false);
    const [discountValue, setDiscountValue] = useState(0.1);
    const [isLoading, setIsLoading] = useState(false);
    const [reciboData, setReciboData] = useState<any | null>(null);

    useEffect(() => {
        const cargarCatalogos = async () => {
            try {
                const [planesData, metodosData] = await Promise.all([
                    paysService.obtenerTiposMembresia(),
                    paysService.obtenerMetodosPago(),
                ]);

                setListaPlanes(planesData);
                setListaMetodos(metodosData);

                if (planesData.length > 0) setPlan(planesData[0].id);
                if (metodosData.length > 0) setPaymentMethod(metodosData[0].id);
            } catch (error) {
                console.log(
                    "Error al alimentar os catálogos de pago desde la bd:>> ",
                    error,
                );
                alert("Error de red al cargar configuraciones financieras.");
            }
        };
        cargarCatalogos();
        if (location.state?.socioId) {
            setSocioSearch(String(location.state.socioId));
        }
    }, [location]);

    const planesOpciones = listaPlanes.map((p) => ({
        id: String(p.id),
        name: p.nombre,
        price: parseFloat(p.monto),
    }));

    const metodosOpciones = listaMetodos.map((m) => {
        const isEfectivo =
            m.nombre.toLowerCase().includes("efectivo") || m.id === 1;
        return {
            id: String(m.id),
            name: m.nombre,
            description: isEfectivo
                ? "Pago en mano al recepcionista"
                : "Depósito o transferencia bancaria",
            icon: isEfectivo ? "payments" : "account_balance",
        };
    });

    const planActivo = listaPlanes.find((p) => p.id === plan);
    const precioBase = planActivo ? parseFloat(planActivo.monto) : 0;
    const total = applyDiscount ? precioBase * (1 - discountValue) : precioBase;

    // funcion para registrar la nueva membresia y el cobro
    const handleRegistrarCobro = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!socioSearch) return alert("Debes ingresar el ID del socio.");
        if (!plan) return alert("Selecciona un plan de membresía.");
        if (!paymentMethod) return alert("Selecciona un método de pago.");

        setIsLoading(true);
        try {
            // armamos el payload con el DTO coordinado
            const data = await paysService.crearMembresiaConPago({
                cliente_id: parseInt(socioSearch, 10),
                tipo_membresia_id: Number(plan),
                descuento: applyDiscount,
                porcentaje_descuento: applyDiscount ? discountValue : 0.0,
                metodo_pago_id: Number(paymentMethod),
            });

            alert(
                "Membresía dada de alta y pago inicial registrado correctamente.",
            );

            // Limpiamos el historial de navegación para no repetir el proceso por accidente
            window.history.replaceState({}, document.title);

            // Guardamos los datos del recibo para mostrarlo en pantalla
            setReciboData(data);
        } catch (error: any) {
            console.error(
                "Error en la transacción coordinada:",
                error.response?.data,
            );
            alert("No se pudo procesar el alta financiera. Revisa la consola.");
        } finally {
            setIsLoading(false);
        }
    };

    // Si hay datos en reciboData, mostramos el componente de recibo en lugar del formulario
    if (reciboData) {
        return <Recibo membresia={reciboData} />;
    }

    return (
        <div className="min-h-screen bg-surface-lowest animate-in fade-in duration-500">
            {/* Header de página */}
            <div className="bg-white border-b border-outline-variant/10 px-8 py-5 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
                <button
                    onClick={() => navigate("/pagos")}
                    className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-all text-neutral-400 hover:text-on-surface"
                >
                    <span className="material-symbols-outlined">
                        arrow_back
                    </span>
                </button>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-xl">
                            point_of_sale
                        </span>
                    </div>
                    <div>
                        <h1 className="text-xl font-black font-headline text-on-surface leading-tight">
                            Procesar Nuevo Cobro
                        </h1>
                        <p className="text-xs text-neutral-400 font-medium">
                            Primera mensualidad del socio
                        </p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleRegistrarCobro}>
                {/* Contenido principal */}
                <div className="max-w-3xl mx-auto px-6 py-8 space-y-8 pb-36">
                    {/* Sección 1 */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/10">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center">
                                1
                            </span>
                            <h2 className="font-bold text-on-surface">
                                Identificar Socio
                            </h2>
                        </div>
                        <BuscadorSocio
                            value={socioSearch}
                            onChange={setSocioSearch}
                            label=""
                        />
                    </section>

                    {/* Sección 2 */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/10">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center">
                                2
                            </span>
                            <h2 className="font-bold text-on-surface">
                                Seleccionar Plan
                            </h2>
                        </div>
                        <PlanesReciclados
                            selectedPlan={String(plan)}
                            onChange={(val) => setPlan(val ? Number(val) : "")}
                            planes={planesOpciones}
                            label=""
                        />
                    </section>

                    {/* Sección 3 */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/10">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center">
                                3
                            </span>
                            <h2 className="font-bold text-on-surface">
                                Método de Pago
                            </h2>
                        </div>
                        <MetodoPago
                            selectedMethod={String(paymentMethod)}
                            onChange={(val) =>
                                setPaymentMethod(val ? Number(val) : "")
                            }
                            methods={metodosOpciones}
                            label=""
                        />
                    </section>

                    {/* Sección 4 */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/10">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="w-7 h-7 rounded-full bg-neutral-200 text-neutral-500 text-xs font-black flex items-center justify-center">
                                4
                            </span>
                            <h2 className="font-bold text-on-surface">
                                Descuento Especial
                            </h2>
                            <span className="text-xs text-neutral-400">
                                (opcional)
                            </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <CheckboxDescuento
                                checked={applyDiscount}
                                onChange={setApplyDiscount}
                                label="Aplicar Descuento"
                                description="Activar un porcentaje sobre el cobro"
                            />
                            {applyDiscount && (
                                <InputDescuento
                                    value={discountValue}
                                    onChange={setDiscountValue}
                                    label="Porcentaje de Descuento"
                                />
                            )}
                        </div>
                    </section>
                </div>

                {/* Barra inferior fija con resumen y botón */}
                <div className="fixed bottom-0 left-64 right-0 bg-white border-t border-outline-variant/10 shadow-[0_-4px_24px_rgba(0,0,0,0.06)] px-6 py-4 z-20">
                    <div className="max-w-3xl mx-auto flex items-center justify-between gap-6">
                        {/* Resumen */}
                        <div className="flex items-center gap-8">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                    Plan
                                </p>
                                <p className="font-bold text-on-surface capitalize">
                                    {planActivo?.nombre || "Mensual"}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                    Método
                                </p>
                                <p className="font-bold text-on-surface">
                                    {listaMetodos.find(
                                        (m) => m.id === paymentMethod,
                                    )?.nombre || "Efectivo"}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                    Total a cobrar
                                </p>
                                <div className="flex items-center gap-2">
                                    <p className="text-2xl font-black text-on-surface">
                                        $
                                        {total.toLocaleString("es-MX", {
                                            minimumFractionDigits: 2,
                                        })}
                                    </p>
                                    {applyDiscount && (
                                        <p className="text-sm text-neutral-400 line-through">
                                            $
                                            {precioBase.toLocaleString("es-MX")}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Acciones */}
                        <div className="flex items-center gap-3 shrink-0">
                            <button
                                onClick={() => navigate("/pagos")}
                                className="px-5 py-2.5 font-bold text-sm text-gray-500 hover:text-gray-800 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="bg-primary text-on-primary px-8 py-3 rounded-2xl font-black text-sm flex items-center gap-2 hover:opacity-90 shadow-lg shadow-primary/30 transition-all hover:scale-105 disabled:opacity-50"
                            >
                                <span className="material-symbols-outlined text-xl">
                                    point_of_sale
                                </span>
                                {isLoading ? "Procesando..." : "Procesar Pago"}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};
