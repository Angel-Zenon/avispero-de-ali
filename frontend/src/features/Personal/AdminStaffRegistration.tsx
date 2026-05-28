import { useState } from "react";
import { CargoSelectField } from "../../components/CargoSelectField";
import { InputField } from "../../components/InputField";
import { Button } from "../../components/Button";
import { registrarEmpleado } from "./StaffService";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/axios";

export const AdminStaffRegistration = () => {
    const [formData, setFormData] = useState({
        curp: "",
        nombre: "",
        apellidos: "",
        fechaNacimiento: "",
        email: "",
        telefono: "",
        cargo: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        const textRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
        const phoneRegex = /^\+?[0-9\s]{10,15}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.curp.trim()) {
            newErrors.curp = "El CURP es requerido";
        } else if (formData.curp.length !== 18) {
            newErrors.curp = "El CURP debe tener exactamente 18 caracteres";
        }

        if (!formData.nombre.trim()) {
            newErrors.nombre = "El nombre es requerido";
        } else if (!textRegex.test(formData.nombre)) {
            newErrors.nombre = "Solo se permiten letras";
        }

        if (!formData.apellidos.trim()) {
            newErrors.apellidos = "Los apellidos son requeridos";
        } else if (!textRegex.test(formData.apellidos)) {
            newErrors.apellidos = "Solo se permiten letras";
        }

        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!formData.fechaNacimiento) {
            newErrors.fechaNacimiento = "La fecha es requerida";
        } else if (!dateRegex.test(formData.fechaNacimiento)) {
            newErrors.fechaNacimiento = "El formato debe ser YYYY-MM-DD";
        } else {
            const today = new Date();
            const birthDate = new Date(formData.fechaNacimiento);
            if (isNaN(birthDate.getTime())) {
                newErrors.fechaNacimiento = "Fecha inválida";
            } else if (birthDate > today) {
                newErrors.fechaNacimiento = "La fecha no puede ser en el futuro";
            }
        }

        if (!formData.email.trim()) {
            newErrors.email = "El correo es requerido";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Correo inválido";
        }

        if (!formData.telefono.trim()) {
            newErrors.telefono = "El teléfono es requerido";
        } else if (!phoneRegex.test(formData.telefono)) {
            newErrors.telefono = "Formato de teléfono inválido";
        }

        if (!formData.cargo) {
            newErrors.cargo = "El cargo es requerido";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: "" });
        }
    };

    const handleConsultarCurp = async () => {
        if (formData.curp.length !== 18) {
            setErrors((prev) => ({
                ...prev,
                curp: "El CURP debe tener exactamente 18 caracteres para autocompletar",
            }));
            return;
        }

        try {
            const response = await api.post("/users/validar-curp/", {
                curp: formData.curp.toUpperCase(),
            });
            const data = response.data;

            const apellidosConcatenados = `${data.apellido_paterno || ""} ${data.apellido_materno || ""}`.trim();

            setFormData((prev) => ({
                ...prev,
                nombre: data.nombres || "",
                apellidos: apellidosConcatenados,
                fechaNacimiento: data.fecha_nacimiento || "",
            }));

            if (errors.curp) {
                setErrors((prev) => ({ ...prev, curp: "" }));
            }
        } catch (error: any) {
            console.error("Error al validar CURP:", error);
            alert(error.response?.data?.error || "No se pudo validar la CURP con RENAPO.");
        }
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);
        try {
            await registrarEmpleado({
                email: formData.email,
                first_name: formData.nombre,
                last_name: formData.apellidos,
                cargo_id: parseInt(formData.cargo, 10),
                curp: formData.curp.toUpperCase(),
                fecha_nacimiento: formData.fechaNacimiento,
                telefono: formData.telefono,
            });

            alert("Empleado registrado exitosamente en el sistema.");
            navigate("/admin/gestor");
        } catch (error: any) {
            if (error.response && error.response.data) {
                setErrors(error.response.data);
            } else {
                alert("Error al intentar dar de alta al empleado.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-12">
            {/* Header Section */}
            <div className="mb-12 text-center">
                <h2 className="text-4xl font-extrabold text-on-background tracking-tight mb-2 font-headline">
                    Alta de Nuevo Personal
                </h2>
                <p className="text-on-surface-variant text-lg">
                    Ingresa los datos para integrar un nuevo miembro al equipo.
                </p>
            </div>

            {/* Focused Form Section */}
            <form onSubmit={handleRegister} className="space-y-8">
                {/* CURP Primary Input */}
                <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-surface-container-high">
                    <label className="block text-xs font-bold uppercase tracking-widest text-primary mb-4 font-body">
                        Validación de Identidad
                    </label>
                    {/* Campo CURP */}
                    <div className="mb-4 flex items-start gap-4">
                        <div className="flex-1">
                            <InputField
                                label="CURP *"
                                name="curp"
                                icon="badge"
                                placeholder="AAAA000000XXXXXX00"
                                maxLength={18}
                                value={formData.curp}
                                onChange={handleChange}
                                error={errors.curp}
                            />
                        </div>
                        <div className="mt-6 w-40">
                            <Button
                                label="Aceptar"
                                type="button"
                                variant="primary"
                                size="sm"
                                onClick={handleConsultarCurp}
                                disabled={formData.curp.length !== 18}
                            />
                        </div>
                    </div>
                </div>

                {/* Personal Information Section */}
                <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-surface-container-high">
                    <div className="border-b border-surface-container-high pb-4 mb-8">
                        <h3 className="text-xl font-bold font-headline">
                            Información Personal
                        </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-6 mb-8 font-body">
                        <InputField
                            label="Nombres *"
                            name="nombre"
                            icon="person"
                            placeholder="Ej. Juan"
                            value={formData.nombre}
                            onChange={handleChange}
                            error={errors.nombre}
                        />

                        <InputField
                            label="Apellidos *"
                            name="apellidos"
                            icon="person"
                            placeholder="Ej. Pérez Gómez"
                            value={formData.apellidos}
                            onChange={handleChange}
                            error={errors.apellidos}
                        />

                        <InputField
                            label="Fecha de Nacimiento *"
                            name="fechaNacimiento"
                            icon="calendar_month"
                            type="date"
                            onClick={(e) => e.currentTarget.showPicker?.()}
                            value={formData.fechaNacimiento}
                            onChange={handleChange}
                            error={errors.fechaNacimiento}
                        />

                        <div className="space-y-2 flex flex-col">
                            <label className="text-sm font-semibold text-on-surface-variant ml-1">
                                Correo Electrónico
                            </label>
                            <input
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-surface-container border-none outline-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all"
                                placeholder="email@ejemplo.com"
                                type="email"
                            />
                        </div>

                        <div className="space-y-2 flex flex-col">
                            <label className="text-sm font-semibold text-on-surface-variant ml-1">
                                Teléfono de Contacto
                            </label>
                            <input
                                name="telefono"
                                value={formData.telefono}
                                onChange={handleChange}
                                className="w-full bg-surface-container border-none outline-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all"
                                placeholder="55 1234 5678"
                                type="tel"
                            />
                        </div>

                        <div className="col-span-2 mt-4 pt-6 border-t border-surface-container-high">
                            <CargoSelectField
                                label="Cargo / Rol *"
                                name="cargo"
                                icon="badge"
                                value={formData.cargo}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="pt-6 border-t border-surface-container flex flex-col items-center">
                        <div className="flex items-center gap-8 mb-8 text-sm">
                            <div className="flex items-center gap-2">
                                <span className="text-on-surface-variant">
                                    Rol:
                                </span>
                                <span className="px-3 py-1 bg-tertiary-container text-on-tertiary-container text-xs font-black rounded-full uppercase tracking-wider">
                                    {formData.cargo || "No asignado"}
                                </span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full max-w-md bg-gradient-to-br from-[#ffd709] to-[#efc900] text-on-primary-container font-black py-5 rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-95 transition-all text-lg tracking-tight uppercase disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                        >
                            {isLoading
                                ? "Registrando..."
                                : "Finalizar Registro de Personal"}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};
