import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { InputField } from '../../components/InputField';
import { Button } from '../../components/Button';
import { getClienteByCodigo, actualizarCliente, type Cliente } from './membersService';
import { useAuth } from '../auth/AuthContext';

export const EditClients = () => {
    const { codigo } = useParams<{ codigo: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [clientData, setClientData] = useState<Cliente | null>(null);

    const [formData, setFormData] = useState({
        telefono: '',
        correo: '',
        telefonoEmergencia: '',
        enfermedades: '',
        estatus: true
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const canEditStatus = !!(user && (user.rol === 'supervisor' || user.rol === 'ejecutivo' || user.is_staff));

    useEffect(() => {
        const fetchClient = async () => {
            if (!codigo) return;
            setIsLoading(true);
            try {
                const client = await getClienteByCodigo(codigo);
                setClientData(client);
                setFormData({
                    telefono: client.telefono || '',
                    correo: client.correo_electronico || '',
                    telefonoEmergencia: client.telefono_emergencia || '',
                    enfermedades: client.enfermedades || '',
                    estatus: client.estatus ?? true
                });
            } catch (error) {
                console.error("Error al obtener los datos del cliente:", error);
                alert("No se pudo cargar la información del cliente. Verifique que el código sea correcto.");
                navigate('/members');
            } finally {
                setIsLoading(false);
            }
        };

        fetchClient();
    }, [codigo, navigate]);

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        const phoneRegex = /^\+?[0-9\s]{10,15}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.telefono.trim()) {
            newErrors.telefono = "El teléfono es requerido";
        } else if (!phoneRegex.test(formData.telefono)) {
            newErrors.telefono = "Formato de teléfono inválido (debe tener entre 10 y 15 dígitos)";
        }

        if (!formData.correo.trim()) {
            newErrors.correo = "El correo electrónico es requerido";
        } else if (!emailRegex.test(formData.correo)) {
            newErrors.correo = "Formato de correo electrónico inválido";
        }

        if (!formData.telefonoEmergencia.trim()) {
            newErrors.telefonoEmergencia = "El teléfono de emergencia es requerido";
        } else if (!phoneRegex.test(formData.telefonoEmergencia)) {
            newErrors.telefonoEmergencia = "Formato de teléfono de emergencia inválido";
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
        if (!codigo) return;
        if (!validateForm()) return;

        setIsSaving(true);
        try {
            await actualizarCliente(codigo, {
                telefono: formData.telefono,
                correo_electronico: formData.correo,
                telefono_emergencia: formData.telefonoEmergencia,
                enfermedades: formData.enfermedades,
                estatus: formData.estatus
            });

            alert("¡La información del cliente ha sido modificada con éxito!");
            navigate('/members');
        } catch (error: any) {
            console.error("Error al actualizar cliente:", error);
            if (error.response && error.response.data) {
                // En caso de que Django retorne errores de validación específicos (como correo único)
                const apiErrors = error.response.data;
                const mappedErrors: Record<string, string> = {};

                if (apiErrors.correo_electronico) {
                    mappedErrors.correo = Array.isArray(apiErrors.correo_electronico)
                        ? apiErrors.correo_electronico[0]
                        : apiErrors.correo_electronico;
                }
                if (apiErrors.telefono) {
                    mappedErrors.telefono = Array.isArray(apiErrors.telefono)
                        ? apiErrors.telefono[0]
                        : apiErrors.telefono;
                }
                if (apiErrors.telefono_emergencia) {
                    mappedErrors.telefonoEmergencia = Array.isArray(apiErrors.telefono_emergencia)
                        ? apiErrors.telefono_emergencia[0]
                        : apiErrors.telefono_emergencia;
                }
                if (apiErrors.enfermedades) {
                    mappedErrors.enfermedades = Array.isArray(apiErrors.enfermedades)
                        ? apiErrors.enfermedades[0]
                        : apiErrors.enfermedades;
                }

                setErrors(mappedErrors);

                // Si no hay errores específicos mapeados pero hubo un error de respuesta, alertamos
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
                <p className="text-sm font-bold text-primary tracking-widest uppercase">Cargando información del cliente...</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto p-8 animate-in fade-in duration-500">
            {/* Encabezado */}
            <header className="mb-12">
                <div className="flex items-center gap-3 mb-2">
                    <button
                        onClick={() => navigate('/members')}
                        className="flex items-center text-xs text-neutral-500 hover:text-primary transition-colors font-bold tracking-wider uppercase gap-1"
                    >
                        <span className="material-symbols-outlined text-sm">arrow_back</span>
                        Volver a Socios
                    </button>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold tracking-wider uppercase">
                        Modificar Información
                    </span>
                </div>
                <h1 className="text-5xl font-extrabold font-headline tracking-tighter text-on-surface">
                    Editar Socio
                </h1>
                {clientData && (
                    <p className="text-on-surface-variant font-medium mt-2">
                        Modificando datos del cliente: <strong className="text-primary font-headline">{clientData.nombres} {clientData.apellido_paterno} {clientData.apellido_materno}</strong> ({codigo})
                    </p>
                )}
            </header>

            {/* Grid principal */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Columna Izquierda: Formulario de edición (9/12) */}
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
                                />
                                <InputField
                                    label="Correo Electrónico *"
                                    name="correo"
                                    icon="mail"
                                    placeholder="correo@ejemplo.com"
                                    value={formData.correo}
                                    onChange={handleChange}
                                    error={errors.correo}
                                />
                            </div>

                            {/* Fila dividida para Teléfono de Emergencia y Enfermedades */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField
                                    label="Teléfono de Emergencia *"
                                    name="telefonoEmergencia"
                                    icon="contact_phone"
                                    placeholder="+52 123 456 7890"
                                    maxLength={15}
                                    value={formData.telefonoEmergencia}
                                    onChange={handleChange}
                                    error={errors.telefonoEmergencia}
                                />
                                <InputField
                                    label="Enfermedades / Padecimientos"
                                    name="enfermedades"
                                    icon="medical_information"
                                    placeholder="Ninguna, asma, diabetes, etc."
                                    value={formData.enfermedades}
                                    onChange={handleChange}
                                    error={errors.enfermedades}
                                />
                            </div>

                            {/* Control de Estatus del Cliente (Sólo editable por Supervisor/Ejecutivo) */}
                            <div className="border-t border-gray-100 pt-6">
                                <label className="text-sm font-semibold text-gray-700 block mb-3">
                                    Estatus del Socio *
                                </label>
                                <div className="flex gap-4 max-w-md">
                                    <button
                                        type="button"
                                        disabled={!canEditStatus}
                                        onClick={() => setFormData(prev => ({ ...prev, estatus: true }))}
                                        className={`flex-1 py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                                            formData.estatus
                                                ? 'bg-green-50 border-green-500 text-green-700 shadow-sm shadow-green-100'
                                                : 'bg-white border-gray-200 text-gray-400 hover:border-gray-300'
                                        } ${!canEditStatus ? 'opacity-65 cursor-not-allowed' : 'active:scale-[0.98]'}`}
                                    >
                                        <span className="material-symbols-outlined text-lg">check_circle</span>
                                        Activo
                                    </button>
                                    <button
                                        type="button"
                                        disabled={!canEditStatus}
                                        onClick={() => setFormData(prev => ({ ...prev, estatus: false }))}
                                        className={`flex-1 py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                                            !formData.estatus
                                                ? 'bg-red-50 border-red-500 text-red-700 shadow-sm shadow-red-100'
                                                : 'bg-white border-gray-200 text-gray-400 hover:border-gray-300'
                                        } ${!canEditStatus ? 'opacity-65 cursor-not-allowed' : 'active:scale-[0.98]'}`}
                                    >
                                        <span className="material-symbols-outlined text-lg">cancel</span>
                                        Inactivo
                                    </button>
                                </div>
                                {!canEditStatus && (
                                    <p className="text-xs text-amber-600 font-medium mt-2.5 flex items-center gap-1.5 bg-amber-50/50 p-2.5 rounded-lg border border-amber-100 max-w-md">
                                        <span className="material-symbols-outlined text-sm">lock</span>
                                        <span>Solo personal <strong>Supervisor</strong> o <strong>Ejecutivo</strong> puede modificar el estatus de un socio.</span>
                                    </p>
                                )}
                            </div>

                            {/* Botones de acción */}
                            <div className="pt-8 flex items-center justify-between mt-4 border-t border-gray-50">
                                <button
                                    type="button"
                                    onClick={() => navigate('/members')}
                                    className="text-gray-500 font-bold hover:text-gray-800 transition-colors"
                                >
                                    Cancelar
                                </button>

                                <div className="w-52">
                                    <Button
                                        label={isSaving ? "Guardando..." : "Guardar Cambios"}
                                        type="submit"
                                        variant="primary"
                                        disabled={isSaving}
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

                        {clientData && (
                            <div className="space-y-4 text-sm">
                                <div>
                                    <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider block">Código Socio</span>
                                    <span className="font-mono font-bold text-on-surface bg-surface-variant px-2 py-1 rounded text-xs inline-block mt-1">#{clientData.codigo_cliente}</span>
                                </div>

                                <hr className="border-outline-variant/5" />

                                <div>
                                    <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider block">Nombre Completo</span>
                                    <span className="font-bold text-on-surface block mt-0.5">{clientData.nombres} {clientData.apellido_paterno} {clientData.apellido_materno}</span>
                                </div>

                                <hr className="border-outline-variant/5" />

                                <div>
                                    <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider block">CURP</span>
                                    <span className="font-mono font-bold text-on-surface block mt-0.5">{clientData.curp}</span>
                                </div>

                                <hr className="border-outline-variant/5" />

                                <div>
                                    <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider block">Fecha de Nacimiento</span>
                                    <span className="font-bold text-on-surface block mt-0.5">{clientData.fecha_nacimiento || 'No registrada'}</span>
                                </div>

                                <hr className="border-outline-variant/5" />

                                <div>
                                    <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider block">Estatus Actual</span>
                                    <span className={`inline-block mt-1 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border ${clientData.estatus
                                            ? 'bg-green-100 text-green-700 border-green-200'
                                            : 'bg-red-100 text-red-700 border-red-200'
                                        }`}>
                                        {clientData.estatus ? 'Activo' : 'Inactivo'}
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
