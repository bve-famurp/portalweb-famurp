import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { CicloRecursos } from '../types/cycleResources.types';

interface CycleSidebarAccordionProps {
  ciclos: CicloRecursos[];
  selectedSubjectId: string;
  openCycleIds: ReadonlySet<string>;
  onToggleCycle: (cicloId: string) => void;
  onToggleAllCycles: () => void;
  onSelectSubject: (cicloId: string, asignaturaId: string) => void;
}

export const CycleSidebarAccordion: React.FC<CycleSidebarAccordionProps> = ({
  ciclos,
  selectedSubjectId,
  openCycleIds,
  onToggleCycle,
  onToggleAllCycles,
  onSelectSubject,
}) => {
  const allOpen =
    ciclos.length > 0 && ciclos.every((ciclo) => openCycleIds.has(ciclo.id));

  return (
    <div className="border border-[#0F172A]/15 rounded-xl bg-white overflow-hidden">
      <div className="px-4 py-3 bg-[#008744] flex items-center justify-between gap-2 text-xs font-sans">
        <span className="font-display text-sm font-extrabold tracking-tight text-white">
          Ciclos
        </span>
        <button
          type="button"
          onClick={onToggleAllCycles}
          className="font-semibold text-white/90 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
        >
          {allOpen ? 'Contraer todos' : 'Expandir todos'}
        </button>
      </div>

      <div className="py-1 lg:max-h-[calc(100vh-21rem)] lg:overflow-y-auto">
        {ciclos.map((ciclo) => {
          const isOpen = openCycleIds.has(ciclo.id);
          const hasSelectedSubject = ciclo.asignaturas.some(
            (asignatura) => asignatura.id === selectedSubjectId
          );

          return (
            <div key={ciclo.id} className="bg-white py-1">
              <button
                type="button"
                onClick={() => onToggleCycle(ciclo.id)}
                aria-expanded={isOpen}
                className="group w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer hover:bg-[#008744]/5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`inline-flex items-center justify-center w-8 h-7 rounded-md border font-display text-xs font-extrabold shrink-0 transition-colors ${
                      hasSelectedSubject
                        ? 'bg-[#0F172A] border-[#0F172A] text-[#8CF9A9]'
                        : 'bg-white border-[#0F172A]/25 text-[#008744] group-hover:border-[#008744]'
                    }`}
                  >
                    {ciclo.romano}
                  </span>
                  <span
                    className={`font-display text-[13px] font-bold uppercase tracking-wide truncate ${
                      hasSelectedSubject || isOpen ? 'text-[#008744]' : 'text-[#0F172A]'
                    }`}
                  >
                    {ciclo.etiquetaOrdinal}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center justify-center w-6 h-6 rounded-md border shrink-0 transition-all duration-200 ${
                    isOpen
                      ? 'bg-[#008744] text-white border-[#008744]'
                      : 'bg-white text-[#0F172A]/40 border-[#0F172A]/20 group-hover:border-[#0F172A]/40 group-hover:text-[#0F172A]'
                  }`}
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              {isOpen && (
                <div className="bg-white pt-0.5 pb-2 space-y-0.5">
                  {ciclo.asignaturas.map((asignatura) => {
                    const totalItems =
                      asignatura.revistas.length + asignatura.libros.length;
                    const isActive = asignatura.id === selectedSubjectId;

                    return (
                      <button
                        key={asignatura.id}
                        type="button"
                        onClick={() => onSelectSubject(ciclo.id, asignatura.id)}
                        className={`w-full pl-5 pr-4 py-2 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer border-l-4 ${
                          isActive
                            ? 'bg-[#0F172A] text-white border-[#8CF9A9]'
                            : 'bg-white text-[#0F172A]/85 hover:text-[#0F172A] border-transparent hover:bg-[#008744]/5'
                        }`}
                      >
                        <span
                          className={`font-sans text-[13px] leading-snug ${
                            isActive ? 'font-semibold' : 'font-normal'
                          }`}
                        >
                          {asignatura.nombre}
                        </span>
                        <span
                          className={`font-sans text-[11px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
                            isActive
                              ? 'bg-[#8CF9A9] text-[#0F172A]'
                              : 'border border-[#0F172A]/15 bg-white text-[#0F172A]/70'
                          }`}
                        >
                          {totalItems}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
