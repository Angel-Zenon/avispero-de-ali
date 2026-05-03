import React from 'react';

interface ButtonProps {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "danger" | "secondary"; // Añadimos secondary por si acaso
  disabled?: boolean;
}

export const Button = ({ 
  label, 
  onClick, 
  type = "button", 
  variant = "primary",
  disabled = false 
}: ButtonProps) => {
  
  // 1. Estilos base: Eliminamos el azul y usamos la identidad del Avispero
  const baseStyles = "w-full font-headline font-extrabold text-lg py-5 rounded-xl transition-all active:scale-[0.98] flex items-center justify-center group shadow-lg";
  
  // 2. Estilos por variante (El "primary" ahora es el amarillo del gym)
  const variantStyles = variant === "primary" 
    ? "bg-primary-container text-on-primary-container hover:bg-primary-fixed-dim shadow-primary-container/30" 
    : variant === "danger"
    ? "bg-error text-on-error hover:bg-error-dim shadow-error/20"
    : "bg-surface-container-high text-on-surface hover:bg-surface-variant shadow-none";

  const disabledStyles = "disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles} ${disabledStyles}`}
    >
      <span>{label}</span>
      {/* Icono dinámico que se mueve al hacer hover (opcional) */}
      <span className="material-symbols-outlined ml-2 transition-transform group-hover:translate-x-1">
        arrow_forward
      </span>
    </button>
  );
};