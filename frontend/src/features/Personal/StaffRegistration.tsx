import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InputField } from '../../components/InputField';
import { Button } from '../../components/Button';

export const StaffRegistration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    rfc: '',
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    puesto: 'Recepcionista',
    telefono: '',
    correo: '',
    password: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const textRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    const phoneRegex = /^\+?[0-9\s]{10,15}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.rfc.trim()) newErrors.rfc = "El RFC es requerido";
    else if (formData.rfc.length < 12) newErrors.rfc = "El RFC debe tener al menos 12 caracteres";
    
    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es requerido";
    else if (!textRegex.test(formData.nombre)) newErrors.nombre = "Solo se permiten letras";

    if (!formData.apellidoPaterno.trim()) newErrors.apellidoPaterno = "El apellido paterno es requerido";
    else if (!textRegex.test(formData.apellidoPaterno)) newErrors.apellidoPaterno = "Solo se permiten letras";

    if (!formData.apellidoMaterno.trim()) newErrors.apellidoMaterno = "El apellido materno es requerido";
    else if (!textRegex.test(formData.apellidoMaterno)) newErrors.apellidoMaterno = "Solo se permiten letras";

    if (!formData.telefono.trim()) newErrors.telefono = "El teléfono es requerido";
    else if (!phoneRegex.test(formData.telefono)) newErrors.telefono = "Formato de teléfono inválido";

    if (!formData.correo.trim()) newErrors.correo = "El correo es requerido";
    else if (!emailRegex.test(formData.correo)) newErrors.correo = "Correo inválido";

    if (!formData.password.trim()) newErrors.password = "La contraseña es requerida";
    else if (formData.password.length < 6) newErrors.password = "Mínimo 6 caracteres";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Registrando nuevo personal...", formData);
      navigate('/personal');
    }
  };

  return (
    <>
      <div className="max-w-5xl mx-auto p-8 animate-in fade-in duration-500">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold tracking-wider uppercase">
              Nuevo Empleado
            </span>
          </div>
          <h1 className="text-5xl font-extrabold font-headline tracking-tighter text-on-surface">
            Alta de Personal
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-9">
            <div className="bg-white rounded-xl p-10 shadow-lg border border-gray-100">
              <form className="space-y-6" onSubmit={handleRegister}>

                {/* RFC y Puesto */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                  <InputField
                    label="RFC *"
                    name="rfc"
                    icon="badge"
                    placeholder="AAAA000000XXX"
                    maxLength={13}
                    value={formData.rfc}
                    onChange={handleChange}
                    error={errors.rfc}
                  />
                  
                  <div className="flex flex-col gap-1 mb-4 text-left">
                    <label className="text-sm font-semibold text-gray-700">Puesto *</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">work</span>
                      <select 
                        name="puesto"
                        value={formData.puesto}
                        onChange={handleChange}
                        className="py-2 pl-10 pr-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary w-full text-black transition-all border-gray-300 bg-white"
                      >
                        <option value="Recepcionista">Recepcionista</option>
                        <option value="Entrenador">Entrenador</option>
                        <option value="Admin">Administrador</option>
                      </select>
                    </div>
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
                    label="Correo Institucional *"
                    name="correo"
                    icon="mail"
                    placeholder="empleado@gym.com"
                    value={formData.correo}
                    onChange={handleChange}
                    error={errors.correo}
                  />
                </div>

                {/* Credenciales de Acceso */}
                <div className="pt-4 mt-4 border-t border-outline-variant/10">
                   <h3 className="text-lg font-bold mb-4 font-headline">Credenciales del Sistema</h3>
                   <div className="w-1/2">
                     <InputField
                       label="Contraseña Temporal *"
                       name="password"
                       type="password"
                       icon="lock"
                       placeholder="••••••••"
                       value={formData.password}
                       onChange={handleChange}
                       error={errors.password}
                     />
                   </div>
                </div>

                {/* Botones de acción */}
                <div className="pt-8 flex items-center justify-between mt-4 border-t border-gray-50">
                  <button 
                    type="button" 
                    onClick={() => navigate('/personal')}
                    className="text-gray-500 font-bold hover:text-gray-800 transition-colors"
                  >
                    Cancelar
                  </button>

                  <div className="w-56">
                    <Button
                      label="Registrar Empleado"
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
              <h4 className="font-black font-headline text-lg mb-4 text-on-surface">Instrucciones</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-xl">security</span>
                  <span>El correo y la contraseña serán sus datos de acceso. Deberán cambiar la contraseña al entrar por primera vez.</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-xl">badge</span>
                  <span>Asegúrate de que el RFC sea correcto para la gestión de nómina.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </>
  );
};
