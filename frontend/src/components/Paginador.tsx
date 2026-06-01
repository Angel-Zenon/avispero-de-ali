import React from 'react';

interface PaginadorProps {
  paginaActual: number;
  totalRegistros: number;
  registrosPorPagina?: number;
  onCambiarPagina: (pagina: number) => void;
}

export const Paginador: React.FC<PaginadorProps> = ({
  paginaActual,
  totalRegistros,
  registrosPorPagina = 10,
  onCambiarPagina,
}) => {
  const totalPaginas = Math.ceil(totalRegistros / registrosPorPagina);

  if (totalPaginas <= 1) return null;

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white border-t border-outline-variant/5">
      <p className="text-xs text-neutral-400 font-medium">
        Mostrando <span className="font-bold text-on-surface">{(paginaActual - 1) * registrosPorPagina + 1}</span> a{' '}
        <span className="font-bold text-on-surface">
          {Math.min(paginaActual * registrosPorPagina, totalRegistros)}
        </span>{' '}
        de <span className="font-bold text-on-surface">{totalRegistros}</span> registros
      </p>
      
      <div className="flex items-center space-x-2">
        <button
          type="button"
          disabled={paginaActual === 1}
          onClick={() => onCambiarPagina(paginaActual - 1)}
          className="w-8 h-8 rounded-full border border-outline-variant/20 flex items-center justify-center text-neutral-400 hover:text-on-surface hover:border-primary disabled:opacity-30 disabled:pointer-events-none transition-all"
        >
          <span className="material-symbols-outlined text-lg">chevron_left</span>
        </button>
        
        <span className="text-xs font-black text-on-surface bg-surface-container-low px-3 py-1.5 rounded-lg text-black">
          Pág. {paginaActual} / {totalPaginas}
        </span>
        
        <button
          type="button"
          disabled={paginaActual === totalPaginas}
          onClick={() => onCambiarPagina(paginaActual + 1)}
          className="w-8 h-8 rounded-full border border-outline-variant/20 flex items-center justify-center text-neutral-400 hover:text-on-surface hover:border-primary disabled:opacity-30 disabled:pointer-events-none transition-all"
        >
          <span className="material-symbols-outlined text-lg">chevron_right</span>
        </button>
      </div>
    </div>
  );
};
