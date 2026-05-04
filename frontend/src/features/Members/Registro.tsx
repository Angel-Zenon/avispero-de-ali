import React from 'react';
import { useNavigate } from 'react-router-dom';
// Importamos los componentes reutilizables de la carpeta components
import { InputField } from '../../components/InputField';
import { Button } from '../../components/Button';

export const Registro = () => {
  const navigate = useNavigate();

  // Función para manejar el envío del formulario
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí en el futuro se conectará con el backend en Django
    console.log("Registrando nuevo miembro...");
    navigate('/pagos');
  };

  return (
    <>
      <div className="max-w-5xl mx-auto p-8">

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

        {/* Cuadrícula principal: Divide la pantalla en 2 columnas en monitores grandes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Columna Izquierda: Formulario (Ocupa 7 de 12 espacios) */}
          <div className="lg:col-span-9">
            <div className="bg-white rounded-xl p-10 shadow-lg border border-gray-100">
              <form className="space-y-8" onSubmit={handleRegister}>

                {/* Campo CURP */}
                <div className="space-y-2 group mb-4">
                  <InputField
                    label="CURP"
                    name="curp"
                    placeholder="AAAA000000XXXXXX00"
                    maxLength={18}
                  />
                </div>

                {/* Fila dividida para Nombre y Fecha */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputField
                    label="Nombre Completo"
                    name="nombre"
                    placeholder="Juan Pérez"
                  />
                  <InputField
                    label="Fecha de Nacimiento"
                    name="fechaNacimiento"
                    type="date"
                  />
                </div>
                {/* Fila dividida para Teléfono y Correo */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputField
                    label="Teléfono"
                    name="telefono"
                    placeholder="+52 123 456 7890"
                    maxLength={15}
                  />
                  <InputField
                    label="Correo Electrónico"
                    name="correo"
                    placeholder="[EMAIL_ADDRESS]"
                  />
                </div>

                {/* Botones de acción */}
                <div className="pt-8 flex items-center justify-between mt-4 border-t border-gray-50">
                  <button type="button" className="text-gray-500 font-bold hover:text-gray-800 transition-colors">
                    Cancelar
                  </button>

                  {/* Contenedor para limitar el ancho del botón de tu compañero */}
                  <div className="w-48">
                    <Button
                      label="Registrar"
                      type="submit"
                      variant="primary"
                    />
                  </div>
                </div>

              </form>
            </div>
          </div>

          {/* Columna Derecha: Panel de Información/Requisitos (Ocupa 5 de 12 espacios) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h4 className="font-black font-headline text-lg mb-4">Requisitos del Gimnasio</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-gray-600">
                  <span className="material-symbols-outlined text-yellow-600 text-lg">check_circle</span>
                  { /* Verificar mayoría de edad con INE original. */}
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-600">
                  <span className="material-symbols-outlined text-yellow-600 text-lg">check_circle</span>
                  {/* Tomar fotografía clara para el control de acceso.*/}
                </li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </>
  );
};