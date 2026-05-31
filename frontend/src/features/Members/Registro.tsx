import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Importamos los componentes reutilizables de la carpeta components
import { InputField } from '../../components/InputField';
import { Button } from '../../components/Button';
import { api } from '../../api/axios';
import { registrarCliente } from './membersService';
export const Registro = () => {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    curp: '',
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    fechaNacimiento: '',
    telefono: '',
    correo: '',
    telefonoEmergencia: '',
    enfermedades: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState('');

  const validateForm = () => {
    setGeneralError('');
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

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!formData.fechaNacimiento) newErrors.fechaNacimiento = "La fecha es requerida";
    else if (!dateRegex.test(formData.fechaNacimiento)) {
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

    if (!formData.telefono.trim()) newErrors.telefono = "El teléfono es requerido";
    else if (!phoneRegex.test(formData.telefono)) newErrors.telefono = "Formato de teléfono inválido";

    if (!formData.correo.trim()) newErrors.correo = "El correo es requerido";
    else if (!emailRegex.test(formData.correo)) newErrors.correo = "Correo inválido";

    if (!formData.telefonoEmergencia.trim()) newErrors.telefonoEmergencia = "El teléfono de emergencia es requerido";
    else if (!phoneRegex.test(formData.telefonoEmergencia)) newErrors.telefonoEmergencia = "Formato de teléfono de emergencia inválido";

    setErrors(newErrors);
    const hayErrores = Object.keys(newErrors).length > 0;
    if (hayErrores) {
      setGeneralError('Revisa los campos marcados en rojo antes de continuar.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return !hayErrores;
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

  
  // Función para manejar el envío del formulario
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return; 

    setIsLoading(true);
    try {
      const nuevoCliente = await registrarCliente({
        curp: formData.curp.toUpperCase(),
        nombres: formData.nombre,
        apellido_paterno: formData.apellidoPaterno,
        apellido_materno: formData.apellidoMaterno,
        fecha_nacimiento: formData.fechaNacimiento,
        telefono: formData.telefono,
        correo_electronico: formData.correo,
        telefono_emergencia: formData.telefonoEmergencia,
        enfermedades: formData.enfermedades
      });

      alert("¡Cliente registrado exitosamente!");

      navigate('/pagos/nuevo', {
        state: { socioId: nuevoCliente.codigo_cliente }
      });

    } catch (error: any) {
      const data = error.response?.data;
      if (data && typeof data === 'object') {
        // Mapear errores de campo de Django a los nombres del formulario
        const fieldMap: Record<string, string> = {
          curp: 'curp',
          nombres: 'nombre',
          apellido_paterno: 'apellidoPaterno',
          apellido_materno: 'apellidoMaterno',
          fecha_nacimiento: 'fechaNacimiento',
          telefono: 'telefono',
          correo_electronico: 'correo',
          telefono_emergencia: 'telefonoEmergencia',
          enfermedades: 'enfermedades',
        };
        const mappedErrors: Record<string, string> = {};
        let mensajeGeneral = '';
        for (const [key, value] of Object.entries(data)) {
          const formKey = fieldMap[key];
          const msg = Array.isArray(value) ? value[0] : String(value);
          if (formKey) mappedErrors[formKey] = msg;
          else mensajeGeneral += msg + ' ';
        }
        setErrors(mappedErrors);
        setGeneralError(mensajeGeneral || (Object.keys(mappedErrors).length ? 'Revisa los campos marcados.' : 'Error al registrar el cliente.'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setGeneralError('Error de conexión con el servidor. Intenta de nuevo.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } finally {
      setIsLoading(false);
    }
};

  // funcion para manejar el autocompletado de la curp
  const handleConsultarCurp = async () => {
    if (formData.curp.length != 18) {
      setErrors(prev => ({ ...prev, curp: "El CURP debe tener exactamente 18 caracteres para autocompletar" }));
      return;
    }

    try {
      // hacemos la petición al backend
      const response = await api.post('/users/validar-curp/', {
        curp: formData.curp.toUpperCase()
      })
      const data = response.data;

      // Autocompletamos el estado del formulario
      setFormData(prev => ({
        ...prev,
        nombre: data.nombres,
        apellidoPaterno: data.apellido_paterno,
        apellidoMaterno: data.apellido_materno,
        fechaNacimiento: data.fecha_nacimiento // Ya viene formateada en YYYY-MM-DD desde Django
      }));

    } catch (error: any) {
      console.error("Error al validar CURP:", error);
      alert(error.response?.data?.error || "No se pudo validar la CURP con RENAPO.");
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
              {generalError && (
                <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm font-medium">
                  <span className="material-symbols-outlined text-red-500 text-xl">error</span>
                  {generalError}
                </div>
              )}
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
                      onClick={handleConsultarCurp}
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
                    onClick={(e) => e.currentTarget.showPicker?.()}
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

                {/* Fila dividida para Teléfono de Emergencia y Enfermedades */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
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
                      label={isLoading ? "Registrando..." : "Registrar Cliente"}
                      type="submit"
                      variant="primary"
                      disabled={isLoading}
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