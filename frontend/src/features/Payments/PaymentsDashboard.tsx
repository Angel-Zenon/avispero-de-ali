import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BuscadorSocio } from "../../components/BuscadorSocio";
import { PlanesReciclados } from "../../components/PlanesReciclados";
import { MetodoPago } from "../../components/MetodoPago";
import { CheckboxDescuento } from "../../components/CheckboxDescuento";
import { InputDescuento } from "../../components/InputDescuento";

const PLANES_MEMBRESIA = [
    { id: "mensual", name: "Mensual", price: 500 },
    { id: "trimestral", name: "Trimestral", price: 1500 },
    { id: "anual", name: "Anual", price: 5500 },
];

interface Transaction {
    folio: string;
    member: string;
    amount: number;
    concept: string;
    method: string;
    date: string;
}

const MOCK_TRANSACTIONS: Transaction[] = [
    {
        folio: "TX-001",
        member: "Irving Pérez",
        amount: 500.0,
        concept: "Mensualidad",
        method: "Efectivo",
        date: "06 May 2026 10:30",
    },
    {
        folio: "TX-002",
        member: "Maria Gonzalez",
        amount: 1500.0,
        concept: "Trimestral",
        method: "Transferencia",
        date: "06 May 2026 11:15",
    },
    {
        folio: "TX-003",
        member: "Juan Camaney",
        amount: 500.0,
        concept: "Mensualidad",
        method: "Efectivo",
        date: "06 May 2026 12:00",
    },
];

export const PaymentsDashboard = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [socioSearch, setSocioSearch] = useState("");
    const [plan, setPlan] = useState("mensual");
    const [paymentMethod, setPaymentMethod] = useState("Cash");
    const [applyDiscount, setApplyDiscount] = useState(false);
    const [discountValue, setDiscountValue] = useState(0.1);

    // Dynamic calculations
    const precioBase = PLANES_MEMBRESIA.find((p) => p.id === plan)?.price ?? 0;
    const total = applyDiscount ? precioBase * (1 - discountValue) : precioBase;

    const filtered = MOCK_TRANSACTIONS.filter(
        (t) =>
            t.folio.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.member.toLowerCase().includes(searchQuery.toLowerCase()),
    );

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
                            onChange={(e) => setSearchQuery(e.target.value)}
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
                            {filtered.map((tx) => (
                                <tr
                                    key={tx.folio}
                                    className="hover:bg-surface-container-low transition-colors group"
                                >
                                    <td className="p-6 text-sm text-neutral-500 font-mono">
                                        {tx.folio}
                                    </td>
                                    <td className="p-6 font-bold text-on-surface">
                                        {tx.member}
                                    </td>
                                    <td className="p-6 text-sm">
                                        {tx.concept}
                                    </td>
                                    <td className="p-6 text-sm">{tx.method}</td>
                                    <td className="p-6 font-bold text-on-surface">
                                        ${tx.amount.toFixed(2)}
                                    </td>
                                    <td className="p-6 text-sm text-neutral-500">
                                        {tx.date}
                                    </td>
                                    <td className="p-6 text-center">
                                        <button
                                            onClick={() => navigate("/recibo")}
                                            className="bg-surface-variant px-3 py-2 rounded-lg hover:bg-primary hover:text-white transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-2 mx-auto"
                                        >
                                            <span className="material-symbols-outlined text-sm">
                                                print
                                            </span>{" "}
                                            Imprimir
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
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
                                    selectedMethod={paymentMethod}
                                    onChange={setPaymentMethod}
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
                                            {total.toLocaleString("es-MX", {
                                                minimumFractionDigits: 2,
                                            })}
                                        </p>
                                        {applyDiscount && (
                                            <p className="text-sm text-neutral-400 line-through">
                                                $
                                                {precioBase.toLocaleString(
                                                    "es-MX",
                                                )}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Acciones */}
                            <div className="flex items-center gap-3 shrink-0 w-full md:w-auto justify-end">
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-5 py-2.5 font-bold text-sm text-gray-500 hover:text-gray-800 transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={() => {
                                        setIsModalOpen(false);
                                        navigate("/recibo");
                                    }}
                                    className="bg-primary text-on-primary px-6 py-2.5 rounded-xl font-black text-sm flex items-center gap-2 hover:opacity-90 shadow-lg shadow-primary/30 transition-all hover:scale-105"
                                >
                                    <span className="material-symbols-outlined text-xl">
                                        point_of_sale
                                    </span>
                                    Procesar Pago
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
