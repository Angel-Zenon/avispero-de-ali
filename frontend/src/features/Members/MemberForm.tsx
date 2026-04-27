import React, { useState } from 'react';
import { InputField } from '../../components/InputField';
import { SelectField } from '../../components/SelectField';
import { Button } from '../../components/Button';

export const MemberForm = () => {
  // Centralizamos el estado en un objeto para que sea escalable
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    membresia: 'mensual',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Aquí irá tu llamada a la API de Django más adelante
      console.log("Enviando a PostgreSQL via Django:", formData);
      
      // Simulamos una espera de red
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert("Socio registrado exitosamente");
      
    } catch (error) {
      console.error("Error al registrar:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 max-w-lg mx-auto mt-8"
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
        Registro de Socio
      </h2>
      
      <InputField 
        label="Nombre Completo" 
        name="nombre" 
        placeholder="Ej. Juan Pérez" 
        value={formData.nombre} 
        onChange={handleChange} 
        required
      />

      <InputField 
        label="Correo Electrónico" 
        name="email" 
        type="email"
        placeholder="socio@email.com" 
        value={formData.email} 
        onChange={handleChange} 
        required
      />

      <InputField 
        label="Teléfono" 
        name="telefono" 
        type="tel"
        placeholder="951 000 0000" 
        value={formData.telefono} 
        onChange={handleChange} 
      />

      <SelectField 
        label="Plan de Membresía" 
        name="membresia"
        value={formData.membresia}
        onChange={handleChange}
        options={[
          { value: 'visita', label: 'Visita Diaria' },
          { value: 'mensual', label: 'Membresía Mensual' },
          { value: 'anual', label: 'Plan Anual' },
        ]}
      />

      <Button 
        label={loading ? "Procesando..." : "Registrar Socio"} 
        type="submit" 
        disabled={loading}
      />
    </form>
  );
};