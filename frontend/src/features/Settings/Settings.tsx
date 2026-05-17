import React, { useState } from 'react';
import { InputField } from '../../components/InputField';
import { Button } from '../../components/Button';

export const Settings = () => {
  const [formData, setFormData] = useState({
    nombreOficial: 'Avispero de Alí',
    direccion: 'Av. Central #123, Centro',
    telefono: '+52 123 456 7890',
    correo: 'contacto@avispero.com',
    horaApertura: '06:00',
    horaCierre: '22:00',
    enviarRecordatorios: true,
    diasAnticipacion: 3,
    plantillaRecordatorio: 'Hola [Nombre], te recordamos que tu membresía vence el [Fecha]. ¡Pasa a renovarla para no perder tu racha!'
  });

  const [darkMode, setDarkMode] = useState(false);
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [backupMessage, setBackupMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData({
        ...formData,
        [name]: (e.target as HTMLInputElement).checked
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleBackup = () => {
    setIsBackingUp(true);
    setBackupMessage('Generando respaldo SQL...');
    
    // Simulamos el tiempo que tardaría en backend
    setTimeout(() => {
      setBackupMessage('Descargando backup_avispero.sql...');
      setTimeout(() => {
        setIsBackingUp(false);
        setBackupMessage('Respaldo generado con éxito');
        
        // Quitar mensaje de éxito después de un rato
        setTimeout(() => setBackupMessage(''), 3000);
      }, 1500);
    }, 2000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Configuración guardada", formData);
    alert("Configuración guardada exitosamente");
  };

  return (
    <div className="max-w-6xl mx-auto p-8 animate-in fade-in duration-500 pb-20">
      
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold font-headline tracking-tighter text-on-surface mb-2">
          Configuración del Sistema
        </h1>
        <p className="text-on-surface-variant font-medium">
          Ajusta las preferencias generales, automatización y mantenimiento del gimnasio.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Columna Izquierda: Configuraciones Generales */}
        <div className="lg:col-span-8 space-y-8">
          
          <form id="settings-form" onSubmit={handleSave} className="space-y-8">
            
            {/* Tarjeta: Configuración General */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold font-headline mb-6 text-on-surface border-b pb-4">
                Información del Local
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField
                  label="Nombre Oficial"
                  name="nombreOficial"
                  icon="store"
                  value={formData.nombreOficial}
                  onChange={handleChange}
                />
                <InputField
                  label="Teléfono de Contacto"
                  name="telefono"
                  icon="call"
                  value={formData.telefono}
                  onChange={handleChange}
                />
                <div className="md:col-span-2">
                  <InputField
                    label="Dirección"
                    name="direccion"
                    icon="location_on"
                    value={formData.direccion}
                    onChange={handleChange}
                  />
                </div>
                <div className="md:col-span-2">
                  <InputField
                    label="Correo Electrónico"
                    name="correo"
                    icon="mail"
                    type="email"
                    value={formData.correo}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Tarjeta: Horarios */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold font-headline mb-6 text-on-surface border-b pb-4 flex items-center gap-2">
                <span className="material-symbols-outlined">schedule</span>
                Horarios de Operación
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField
                  label="Hora de Apertura"
                  name="horaApertura"
                  type="time"
                  value={formData.horaApertura}
                  onChange={handleChange}
                />
                <InputField
                  label="Hora de Cierre"
                  name="horaCierre"
                  type="time"
                  value={formData.horaCierre}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Tarjeta: Automatización y Correos */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold font-headline mb-6 text-on-surface border-b pb-4 flex items-center gap-2">
                <span className="material-symbols-outlined">smart_toy</span>
                Automatización
              </h2>
              
              <div className="mb-6 flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                <div>
                  <h3 className="font-bold text-gray-800">Recordatorios de Vencimiento</h3>
                  <p className="text-sm text-gray-500">Enviar correo automático antes de que expire la membresía</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    name="enviarRecordatorios"
                    className="sr-only peer" 
                    checked={formData.enviarRecordatorios}
                    onChange={handleChange}
                  />
                  <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-container rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              {formData.enviarRecordatorios && (
                <div className="animate-in fade-in slide-in-from-top-4 duration-300 space-y-6">
                  <div className="w-1/3">
                    <InputField
                      label="Días de Anticipación"
                      name="diasAnticipacion"
                      type="number"
                      min={1}
                      max={30}
                      value={formData.diasAnticipacion}
                      onChange={handleChange}
                    />
                  </div>
                  
                  <div className="flex flex-col gap-1 text-left">
                    <label className="text-sm font-semibold text-gray-700">
                      Plantilla del Correo
                    </label>
                    <textarea 
                      name="plantillaRecordatorio"
                      rows={4}
                      className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none text-gray-800"
                      value={formData.plantillaRecordatorio}
                      onChange={handleChange}
                    ></textarea>
                    <p className="text-xs text-gray-400 mt-1">Variables disponibles: [Nombre], [Fecha]</p>
                  </div>
                </div>
              )}
            </div>
            
            {/* Guardar cambios */}
            <div className="flex justify-end">
              <div className="w-48">
                <Button label="Guardar Cambios" type="submit" variant="primary" />
              </div>
            </div>

          </form>
        </div>

        {/* Columna Derecha: Sistema y Utilidades */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Apariencia */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10">
            <h4 className="font-black font-headline text-lg mb-4 text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined">palette</span>
              Apariencia
            </h4>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Modo Oscuro</span>
              <button 
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full transition-colors flex items-center justify-center ${darkMode ? 'bg-neutral-800 text-yellow-400' : 'bg-yellow-100 text-yellow-600'}`}
              >
                <span className="material-symbols-outlined">
                  {darkMode ? 'dark_mode' : 'light_mode'}
                </span>
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-3">
              Cambia la paleta de colores del sistema. (Sólo simulación por ahora).
            </p>
          </div>

          {/* Respaldos */}
          <div className="bg-red-50 rounded-xl p-6 shadow-sm border border-red-100">
            <h4 className="font-black font-headline text-lg mb-2 text-red-800 flex items-center gap-2">
              <span className="material-symbols-outlined">database</span>
              Respaldo de Base de Datos
            </h4>
            <p className="text-sm text-red-600 mb-6">
              Exporta una copia de seguridad de toda la base de datos (Miembros, pagos, personal, etc).
            </p>
            
            <button 
              onClick={handleBackup}
              disabled={isBackingUp}
              className={`w-full py-4 rounded-xl font-bold transition-all flex justify-center items-center gap-2 ${
                isBackingUp 
                ? 'bg-red-200 text-red-800 cursor-wait' 
                : 'bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-500/30'
              }`}
            >
              {isBackingUp ? (
                <>
                  <span className="material-symbols-outlined animate-spin">sync</span>
                  Procesando...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined">cloud_download</span>
                  Generar Respaldo Ahora
                </>
              )}
            </button>
            
            {/* Mensaje de estado del respaldo */}
            {backupMessage && (
              <div className={`mt-4 p-3 rounded-lg text-sm text-center font-medium animate-in fade-in slide-in-from-top-2 ${
                backupMessage.includes('éxito') ? 'bg-green-100 text-green-700' : 'bg-blue-50 text-blue-700'
              }`}>
                {backupMessage}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
