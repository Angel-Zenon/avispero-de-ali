import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Importamos los componentes reutilizables de la carpeta components
import { InputField } from '../../components/InputField';
import { Button } from '../../components/Button';

export const Registro = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    curp: '',
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    fechaNacimiento: '',
    telefono: '',
    correo: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const textRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    // Permite formato +52 123 456 7890 o 1234567890
    const phoneRegex = /^\+?[0-9\s]{10,15}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.curp.trim()) newErrors.curp = "El CURP es requerido";
    else if (formData.curp.length !== 18) newErrors.curp = "El CURP debe tener exactamente 18 caracteres";

    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es requerido";
    else if (!textRegex.test(formData.nombre)) newErrors.nombre = "Solo se permiten letras";

    if (!formData.apellidoPaterno.trim()) newErrors.apellidoPaterno = "El apellido paterno es requerido";
    else if (!textRegex.test(formData.apellidoPaterno)) newErrors.apellidoPaterno = "Solo se permiten letras";

    if (!formData.apellidoMaterno.trim()) newErrors.apellidoMaterno = "El apellido materno es requerido";
    else if (!textRegex.test(formData.apellidoMaterno)) newErrors.apellidoMaterno = "Solo se permiten letras";

    if (!formData.fechaNacimiento) newErrors.fechaNacimiento = "La fecha es requerida";
    else {
      const today = new Date();
      const birthDate = new Date(formData.fechaNacimiento);
      if (birthDate > today) newErrors.fechaNacimiento = "La fecha no puede ser en el futuro";
    }

    if (!formData.telefono.trim()) newErrors.telefono = "El teléfono es requerido";
    else if (!phoneRegex.test(formData.telefono)) newErrors.telefono = "Formato de teléfono inválido";

    if (!formData.correo.trim()) newErrors.correo = "El correo es requerido";
    else if (!emailRegex.test(formData.correo)) newErrors.correo = "Correo inválido";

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

  const handleCurpFill = () => {
    if (formData.curp.length === 18) {
      const yearStr = formData.curp.substring(4, 6);
      const monthStr = formData.curp.substring(6, 8);
      const dayStr = formData.curp.substring(8, 10);

      const yearInt = parseInt(yearStr, 10);
      const fullYear = yearInt > 30 ? `19${yearStr}` : `20${yearStr}`;

      setFormData(prev => ({
        ...prev,
        fechaNacimiento: `${fullYear}-${monthStr}-${dayStr}`
      }));
    } else {
      setErrors(prev => ({ ...prev, curp: "El CURP debe tener exactamente 18 caracteres para autocompletar" }));
    }
  };

  // Función para manejar el envío del formulario
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Aquí en el futuro se conectará con el backend en Django
      console.log("Registrando nuevo miembro...", formData);
      navigate('/pagos');
    }
  };

  return (
    <>
      <div className="max-w-5xl mx-auto p-8 animate-in fade-in duration-500">

        {/* Encabezado de la página */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-[10px] font-bold tracking-wider uppercase">
              Nuevo Cliente
            </span>
          </div>
          <h1 className="text-5xl font-extrabold font-headline tracking-tighter text-on-surface">
            Registro de Nuevo Miembro
          </h1>
        </header>

        {/* Cuadrícula principal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Columna Izquierda: Formulario (Ocupa 7 de 12 espacios) */}
          <div className="lg:col-span-9">
            <div className="bg-white rounded-xl p-10 shadow-lg border border-gray-100">
              <form className="space-y-6" onSubmit={handleRegister}>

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
                      onClick={handleCurpFill}
                    />
                  </div>
                </div>

                {/* Fila dividida para Nombres */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <InputField
                    label="Nombre(s) *"
                    name="nombre"
                    icon="person"
                    placeholder="Juan"
                    value={formData.nombre}
                    onChange={handleChange}
                    error={errors.nombre}
                  />
                  <InputField
                    label="Apellido Paterno *"
                    name="apellidoPaterno"
                    placeholder="Pérez"
                    value={formData.apellidoPaterno}
                    onChange={handleChange}
                    error={errors.apellidoPaterno}
                  />
                  <InputField
                    label="Apellido Materno *"
                    name="apellidoMaterno"
                    placeholder="Gómez"
                    value={formData.apellidoMaterno}
                    onChange={handleChange}
                    error={errors.apellidoMaterno}
                  />
                </div>

                <div className="mb-4 w-1/3">
                  <InputField
                    label="Fecha de Nacimiento *"
                    name="fechaNacimiento"
                    icon="calendar_month"
                    type="date"
                    value={formData.fechaNacimiento}
                    onChange={handleChange}
                    error={errors.fechaNacimiento}
                  />
                </div>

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

                {/* Botones de acción */}
                <div className="pt-8 flex items-center justify-between mt-4 border-t border-gray-50">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="text-gray-500 font-bold hover:text-gray-800 transition-colors"
                  >
                    Cancelar
                  </button>

                  <div className="w-48">
                    <Button
                      label="Registrar Cliente"
                      type="submit"
                      variant="primary"
                    />
                  </div>
                </div>

              </form>
            </div>
          </div>

          {/* Columna Derecha: Panel de Información/Requisitos */}
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10">
              <h4 className="font-black font-headline text-lg mb-4 text-on-surface">Requisitos del Gimnasio</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>Todos los campos con (*) son obligatorios.</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>Verificar mayoría de edad con INE original o carta responsiva.</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>El correo debe ser válido para enviar los recibos de pago.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </>
  );
};