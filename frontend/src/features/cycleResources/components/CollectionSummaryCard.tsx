import React from 'react';
import type { ResumenCicloRecursos } from '../types/cycleResources.types';

interface CollectionSummaryCardProps {
  etiquetaCiclo: string;
  resumen: ResumenCicloRecursos;
}

export const CollectionSummaryCard: React.FC<CollectionSummaryCardProps> = ({
  etiquetaCiclo,
  resumen,
}) => {
  return (
    <div className="bg-white border-2 border-[#0F172A] rounded-tl-[24px] rounded-br-[24px] rounded-tr-lg rounded-bl-lg p-4 sm:p-5 shadow-urp-brutal">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0F172A]/15">
        <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60">
          Resumen de Colección
        </span>
        <span className="font-display font-bold text-xs px-2.5 py-1 rounded-md bg-[#0F172A] text-[#8CF9A9]">
          {etiquetaCiclo}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 pt-3 text-center">
        <div>
          <span className="block font-display font-extrabold text-xl sm:text-2xl text-[#0F172A]">
            {resumen.totalAsignaturas}
          </span>
          <span className="block font-sans text-xs text-[#0F172A]/65 font-medium">
            Asignaturas
          </span>
        </div>

        <div className="border-x border-[#0F172A]/15">
          <span className="block font-display font-extrabold text-xl sm:text-2xl text-[#008744]">
            {resumen.totalRevistas}
          </span>
          <span className="block font-sans text-xs text-[#0F172A]/65 font-medium">
            Revistas
          </span>
        </div>

        <div>
          <span className="block font-display font-extrabold text-xl sm:text-2xl text-[#0F172A]">
            {resumen.totalLibros}
          </span>
          <span className="block font-sans text-xs text-[#0F172A]/65 font-medium">
            Libros
          </span>
        </div>
      </div>
    </div>
  );
};
