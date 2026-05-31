import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { InputField } from '../../components/InputField';
import { Button } from '../../components/Button';
import { getEmpleadoById, actualizarEmpleado, type Empleado } from './StaffService';
import { useAuth } from '../auth/AuthContext';

export const EditStaff = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [staffData, setStaffData] = useState<Empleado | null>(null);

    const [formData, setFormData] = useState({
        telefono: '',
        email: '',
        is_active: true
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const canEdit = !!(user && (user.rol === 'supervisor' || user.rol === 'ejecutivo' || user.is_staff));

    useEffect(() => {
        const fetchStaff = async () => {
            if (!id) return;
            setIsLoading(true);
            try {
                const empleado = await getEmpleadoById(id);
                setStaffData(empleado);
                setFormData({
                    telefono: empleado.usuario.telefono || '',
                    email: empleado.usuario.email || '',
                    is_active: empleado.usuario.is_active ?? true
                });
            } catch (error) {
                console.error("Error al obtener los datos del empleado:", error);
                alert("No se pudo cargar la información del empleado.");
                navigate('/personal');
            } finally {
                setIsLoading(false);
            }
        };

        fetchStaff();
    }, [id, navigate]);

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        const phoneRegex = /^\+?[0-9\s]{10,15}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.telefono.trim()) {
            newErrors.telefono = "El teléfono es requerido";
        } else if (!phoneRegex.test(formData.telefono)) {
            newErrors.telefono = "Formato de teléfono inválido (debe tener entre 10 y 15 dígitos)";
        }

        if (!formData.email.trim()) {
            newErrors.email = "El correo electrónico es requerido";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Formato de correo electrónico inválido";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!id) return;
        if (!validateForm()) return;

        setIsSaving(true);
        try {
            await actualizarEmpleado(id, {
                telefono: formData.telefono,
                email: formData.email,
                is_active: formData.is_active
            });

            alert("¡La información del empleado ha sido modificada con éxito!");
            navigate(-1);
        } catch (error: any) {
            console.error("Error al actualizar empleado:", error);
            if (error.response && error.response.data) {
                const apiErrors = error.response.data;
                const mappedErrors: Record<string, string> = {};

                if (apiErrors.email) {
                    mappedErrors.email = Array.isArray(apiErrors.email)
                        ? apiErrors.email[0]
                        : apiErrors.email;
                }
                if (apiErrors.telefono) {
                    mappedErrors.telefono = Array.isArray(apiErrors.telefono)
                        ? apiErrors.telefono[0]
                        : apiErrors.telefono;
                }

                setErrors(mappedErrors);

                if (Object.keys(mappedErrors).length === 0) {
                    alert(JSON.stringify(apiErrors));
                }
            } else {
                alert("Ocurrió un error en el servidor al intentar modificar los datos.");
            }
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] py-20 space-y-4">
                <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
                <p className="text-sm font-bold text-primary tracking-widest uppercase">Cargando información del empleado...</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto p-8 animate-in fade-in duration-500">
            {/* Encabezado */}
            <header className="mb-12">
                <div className="flex items-center gap-3 mb-2">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center text-xs text-neutral-500 hover:text-primary transition-colors font-bold tracking-wider uppercase gap-1"
                    >
                        <span className="material-symbols-outlined text-sm">arrow_back</span>
                        Volver a Personal
                    </button>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold tracking-wider uppercase">
                        Modificar Información
                    </span>
                </div>
                <h1 className="text-5xl font-extrabold font-headline tracking-tighter text-on-surface">
                    Editar Empleado
                </h1>
                {staffData && (
                    <p className="text-on-surface-variant font-medium mt-2">
                        Modificando datos del empleado: <strong className="text-primary font-headline">{staffData.usuario.first_name} {staffData.usuario.last_name}</strong>
                    </p>
                )}
            </header>

            {/* Grid principal */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Columna Izquierda: Formulario de edición (8/12) */}
                <div className="lg:col-span-8">
                    <div className="bg-white rounded-xl p-10 shadow-lg border border-gray-100">
                        <form onSubmit={handleSubmit} className="space-y-6">

                            <h3 className="font-headline font-bold text-xl text-on-surface mb-6 border-b pb-3 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">edit_note</span>
                                Campos Editables
                            </h3>

                            {/* Fila dividida para Teléfono y Correo */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField
                                    label="Teléfono Celular *"
                                    name="telefono"
                                    icon="smartphone"
                                    placeholder="+52 123 456 7890"
                                    maxLength={15}
                                    value={formData.telefono}
                                    onChange={handleChange}
                                    error={errors.telefono}
                                    disabled={!canEdit}
                                />
                                <InputField
                                    label="Correo Electrónico *"
                                    name="email"
                                    icon="mail"
                                    placeholder="correo@ejemplo.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    error={errors.email}
                                    disabled={!canEdit}
                                />
                            </div>

                            {/* Control de Estatus del Empleado (Sólo editable por Supervisor/Ejecutivo/Admin) */}
                            <div className="border-t border-gray-100 pt-6">
                                <label className="text-sm font-semibold text-gray-700 block mb-3">
                                    Estatus del Empleado *
                                </label>
                                <div className="flex gap-4 max-w-md">
                                    <button
                                        type="button"
                                        disabled={!canEdit}
                                        onClick={() => setFormData(prev => ({ ...prev, is_active: true }))}
                                        className={`flex-1 py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                                            formData.is_active
                                                ? 'bg-green-50 border-green-500 text-green-700 shadow-sm shadow-green-100'
                                                : 'bg-white border-gray-200 text-gray-400 hover:border-gray-300'
                                        } ${!canEdit ? 'opacity-65 cursor-not-allowed' : 'active:scale-[0.98]'}`}
                                    >
                                        <span className="material-symbols-outlined text-lg">check_circle</span>
                                        Activo
                                    </button>
                                    <button
                                        type="button"
                                        disabled={!canEdit}
                                        onClick={() => setFormData(prev => ({ ...prev, is_active: false }))}
                                        className={`flex-1 py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                                            !formData.is_active
                                                ? 'bg-red-50 border-red-500 text-red-700 shadow-sm shadow-red-100'
                                                : 'bg-white border-gray-200 text-gray-400 hover:border-gray-300'
                                        } ${!canEdit ? 'opacity-65 cursor-not-allowed' : 'active:scale-[0.98]'}`}
                                    >
                                        <span className="material-symbols-outlined text-lg">cancel</span>
                                        Inactivo
                                    </button>
                                </div>
                                {!canEdit && (
                                    <p className="text-xs text-amber-600 font-medium mt-2.5 flex items-center gap-1.5 bg-amber-50/50 p-2.5 rounded-lg border border-amber-100 max-w-md">
                                        <span className="material-symbols-outlined text-sm">lock</span>
                                        <span>Solo personal <strong>Supervisor</strong> o <strong>Ejecutivo</strong> puede modificar el estatus del personal.</span>
                                    </p>
                                )}
                            </div>

                            {/* Botones de acción */}
                            <div className="pt-8 flex items-center justify-between mt-4 border-t border-gray-50">
                                <button
                                    type="button"
                                    onClick={() => navigate(-1)}
                                    className="text-gray-500 font-bold hover:text-gray-800 transition-colors"
                                >
                                    Cancelar
                                </button>

                                <div className="w-52">
                                    <Button
                                        label={isSaving ? "Guardando..." : "Guardar Cambios"}
                                        type="submit"
                                        variant="primary"
                                        disabled={isSaving || !canEdit}
                                    />
                                </div>
                            </div>

                        </form>
                    </div>
                </div>

                {/* Columna Derecha: Panel Informativo de Datos No Editables (4/12) */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10">
                        <h4 className="font-black font-headline text-lg mb-4 text-on-surface flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-xl">info</span>
                            Datos de Identidad
                        </h4>
                        <p className="text-xs text-neutral-500 mb-6 uppercase tracking-wider font-semibold">Estos datos no son modificables desde este panel por motivos de integridad de identidad.</p>

                        {staffData && (
                            <div className="space-y-4 text-sm">
                                <div>
                                    <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider block">ID Empleado</span>
                                    <span className="font-mono font-bold text-on-surface bg-surface-variant px-2 py-1 rounded text-xs inline-block mt-1">#{staffData.usuario.id}</span>
                                </div>

                                <hr className="border-outline-variant/5" />

                                <div>
                                    <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider block">Nombre Completo</span>
                                    <span className="font-bold text-on-surface block mt-0.5">{staffData.usuario.first_name} {staffData.usuario.last_name}</span>
                                </div>

                                <hr className="border-outline-variant/5" />

                                <div>
                                    <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider block">CURP</span>
                                    <span className="font-mono font-bold text-on-surface block mt-0.5">{staffData.usuario.curp}</span>
                                </div>

                                <hr className="border-outline-variant/5" />

                                <div>
                                    <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider block">Cargo / Rol</span>
                                    <span className="px-3 py-1 bg-tertiary-container text-on-tertiary-container text-xs font-black rounded-full uppercase tracking-wider inline-block mt-1">
                                        {staffData.cargo.nombre}
                                    </span>
                                </div>

                                <hr className="border-outline-variant/5" />

                                <div>
                                    <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider block">Estatus Actual</span>
                                    <span className={`inline-block mt-1 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border ${staffData.usuario.is_active
                                            ? 'bg-green-100 text-green-700 border-green-200'
                                            : 'bg-red-100 text-red-700 border-red-200'
                                        }`}>
                                        {staffData.usuario.is_active ? 'Activo' : 'Inactivo'}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};
