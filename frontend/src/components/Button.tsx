interface ButtonProps {
    label: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    variant?: "primary" | "danger" | "secondary"; // Añadimos secondary por si acaso
    disabled?: boolean;
    size?: "sm" | "md" | "lg";
    className?: string;
}

export const Button = ({
    label,
    onClick,
    type = "button",
    variant = "primary",
    disabled,
    size = "lg",
    className = "",
}: ButtonProps) => {
    // 1. Estilos de tamaño
    const sizeStyles =
        size === "sm"
            ? "py-2 px-4 text-sm rounded-lg"
            : size === "md"
              ? "py-3 px-6 text-base rounded-lg"
              : "py-5 px-8 text-lg rounded-xl"; // lg (anterior por defecto)

    // 2. Estilos base (extraído el padding, tamaño de fuente y redondeado al sizeStyles)
    const baseStyles = `w-full font-headline font-extrabold transition-all active:scale-[0.98] flex items-center justify-center group shadow-lg ${sizeStyles}`;

    // 3. Estilos por variante
    const variantStyles =
        variant === "primary"
            ? "bg-primary-container text-on-primary-container hover:bg-primary-fixed-dim shadow-primary-container/30"
            : variant === "danger"
              ? "bg-error text-on-error hover:bg-error-dim shadow-error/20"
              : "bg-surface-container-high text-on-surface hover:bg-surface-variant shadow-none";

    const disabledStyles =
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none";

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variantStyles} ${disabledStyles} ${className}`}
        >
            <span>{label}</span>
            {/* Icono dinámico que se mueve al hacer hover (opcional) */}
            <span className="material-symbols-outlined ml-2 transition-transform group-hover:translate-x-1">
                arrow_forward
            </span>
        </button>
    );
};
