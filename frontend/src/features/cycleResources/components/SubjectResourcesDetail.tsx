import React, { useMemo, useRef } from 'react';
import { BookOpen, ExternalLink, Info, Newspaper } from 'lucide-react';
import type {
  AsignaturaRecursos,
  CicloRecursos,
  LibroRecurso,
} from '../types/cycleResources.types';
import { BookResourceCard } from './BookResourceCard';
import { useGsapEntrance } from '../../../utils/useGsapEntrance';

export type ResourceFilterTab = 'todos' | 'libros' | 'revistas' | 'electronico';

interface SubjectResourcesDetailProps {
  ciclo: CicloRecursos;
  asignatura: AsignaturaRecursos;
  activeTab: ResourceFilterTab;
  copiedBookId: string | null;
  onTabChange: (tab: ResourceFilterTab) => void;
  onCopySignatura: (libroId: string, signatura: string) => void;
}

const pluralize = (count: number, singular: string, plural: string): string =>
  count === 1 ? singular : plural;

const getHostname = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'Acceso externo';
  }
};

const EMPTY_TAB_MESSAGES: Record<ResourceFilterTab, string> = {
  todos: 'No se encontraron recursos registrados para esta asignatura.',
  revistas: 'Esta asignatura no registra revistas científicas en el catálogo actual.',
  libros: 'No hay libros registrados para esta asignatura.',
  electronico:
    'Esta asignatura no dispone de recursos en formato electrónico por el momento. Puedes consultar los ejemplares físicos disponibles.',
};

export const SubjectResourcesDetail: React.FC<SubjectResourcesDetailProps> = ({
  ciclo,
  asignatura,
  activeTab,
  copiedBookId,
  onTabChange,
  onCopySignatura,
}) => {
  const totalJournals = asignatura.revistas.length;
  const totalBooks = asignatura.libros.length;
  const totalElectronic =
    totalJournals +
    asignatura.libros.filter((libro) => Boolean(libro.electronicoUrl)).length;

  const { showJournals, filteredBooks } = useMemo(() => {
    if (activeTab === 'libros') {
      return { showJournals: false, filteredBooks: asignatura.libros };
    }
    if (activeTab === 'revistas') {
      return { showJournals: totalJournals > 0, filteredBooks: [] as LibroRecurso[] };
    }
    if (activeTab === 'electronico') {
      return {
        showJournals: totalJournals > 0,
        filteredBooks: asignatura.libros.filter((libro) => Boolean(libro.electronicoUrl)),
      };
    }
    return { showJournals: totalJournals > 0, filteredBooks: asignatura.libros };
  }, [activeTab, asignatura.libros, totalJournals]);

  const groupedBooks = useMemo(() => {
    const hasSubareas = filteredBooks.some((libro) => Boolean(libro.subarea));
    if (!hasSubareas) {
      return null;
    }
    const order: string[] = [];
    const map = new Map<string, LibroRecurso[]>();
    for (const libro of filteredBooks) {
      const key = libro.subarea || 'GENERAL';
      if (!map.has(key)) {
        map.set(key, []);
        order.push(key);
      }
      map.get(key)!.push(libro);
    }
    return order.map((subarea) => ({
      subarea,
      libros: map.get(subarea)!,
    }));
  }, [filteredBooks]);

  const tabs: Array<{ id: ResourceFilterTab; label: string; count: number }> = [
    { id: 'todos', label: 'Todos', count: totalJournals + totalBooks },
    { id: 'libros', label: 'Libros', count: totalBooks },
    { id: 'revistas', label: 'Revistas', count: totalJournals },
    { id: 'electronico', label: 'Solo Electrónico', count: totalElectronic },
  ];

  const isEmptySelection = !showJournals && filteredBooks.length === 0;
  const contentRef = useRef<HTMLDivElement>(null);
  const entranceKey = `${asignatura.id}-${activeTab}`;

  useGsapEntrance(contentRef, '.cycle-resource-item', [entranceKey], {
    y: 14,
    duration: 0.4,
    ease: 'power2.out',
    stagger: (index) => Math.min(index * 0.025, 0.26),
    clearProps: 'transform,opacity',
    skip: isEmptySelection,
  });

  return (
    <div>
      <div className="border-2 border-[#0F172A] rounded-2xl bg-white p-6 sm:p-7 shadow-urp-brutal mb-6">
        <nav
          className="flex flex-wrap items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider mb-3"
          aria-label="Ruta de asignatura"
        >
          <span className="text-[#008744]">{ciclo.etiqueta}</span>
          <span className="text-[#0F172A]/40">/</span>
          <span className="text-[#0F172A]/75">{asignatura.nombre}</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            {asignatura.nombre}
          </h2>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#0F172A]/25 bg-white font-sans text-xs font-bold text-[#0F172A]">
              <Newspaper className="w-3.5 h-3.5 text-[#008744]" />
              <span>
                {totalJournals} {pluralize(totalJournals, 'revista', 'revistas')}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#0F172A]/25 bg-white font-sans text-xs font-bold text-[#0F172A]">
              <BookOpen className="w-3.5 h-3.5 text-[#008744]" />
              <span>
                {totalBooks} {pluralize(totalBooks, 'libro', 'libros')}
              </span>
            </span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar recursos de la asignatura"
          className="flex flex-wrap items-center gap-2.5 mt-6 pt-5 border-t border-[#0F172A]/15"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 font-sans text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-[2px_2px_0px_#008744]'
                    : 'bg-white text-[#0F172A] border-[#0F172A]/25 hover:border-[#0F172A] hover:bg-[#008744]/5'
                }`}
              >
                {isActive && <span className="w-2 h-2 rounded-full bg-[#8CF9A9]" />}
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[11px] font-extrabold ${
                    isActive
                      ? 'bg-white/15 text-[#8CF9A9]'
                      : 'border border-[#0F172A]/15 text-[#0F172A]/65'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {isEmptySelection ? (
        <div className="border-2 border-[#0F172A] rounded-2xl bg-white p-8 sm:p-10 text-center shadow-[3px_3px_0px_#0F172A]">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl border-2 border-[#0F172A] bg-[#008744]/10 flex items-center justify-center text-[#008744]">
            <Info className="w-6 h-6" />
          </div>
          <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
            Sin recursos para este filtro
          </h3>
          <p className="font-sans text-sm text-[#0F172A]/70 max-w-md mx-auto mt-1.5 leading-relaxed">
            {EMPTY_TAB_MESSAGES[activeTab]}
          </p>
          <button
            type="button"
            onClick={() => onTabChange('todos')}
            className="tactile-btn-green mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00A859] hover:bg-[#008744] text-white border-2 border-[#0F172A] font-sans text-xs font-bold cursor-pointer"
          >
            <span>Mostrar todos los recursos</span>
          </button>
        </div>
      ) : (
        <div ref={contentRef}>
          {showJournals && (
            <section className="mb-7" aria-labelledby="heading-revistas-cientificas">
              <div className="flex items-center justify-between mb-3">
                <h3
                  id="heading-revistas-cientificas"
                  className="font-display text-lg font-extrabold text-[#0F172A] flex items-center gap-2.5"
                >
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#008744] inline-block" />
                  <span>Revistas Científicas</span>
                </h3>
                <span className="font-sans text-xs font-bold text-[#0F172A]/65">
                  {asignatura.revistas.length}{' '}
                  {pluralize(asignatura.revistas.length, 'título', 'títulos')}
                </span>
              </div>

              <div className="rounded-xl bg-white border border-[#0F172A]/15 p-2 shadow-sm divide-y divide-[#0F172A]/10">
                {asignatura.revistas.map((revista) => (
                  <a
                    key={revista.id}
                    href={revista.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Abrir ${revista.titulo}`}
                    aria-label={`Abrir ${revista.titulo}`}
                    className="cycle-resource-item group py-3.5 px-3.5 rounded-lg hover:bg-[#008744] text-[#0F172A] hover:text-white transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-[#008744]/10 text-[#008744] group-hover:bg-white group-hover:text-[#008744] flex items-center justify-center shrink-0 transition-colors">
                        <Newspaper className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm sm:text-[15px] font-bold text-[#0F172A] group-hover:text-white transition-colors truncate">
                          {revista.titulo}
                        </p>
                        <p className="font-sans text-xs text-[#0F172A]/60 group-hover:text-white/80 transition-colors mt-0.5 truncate">
                          {getHostname(revista.url)}
                        </p>
                      </div>
                    </div>

                    <div
                      className="w-10 h-10 rounded-full border border-[#0F172A]/15 group-hover:border-white group-hover:bg-white text-[#0F172A] group-hover:text-[#008744] flex items-center justify-center transition-all shrink-0 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      <ExternalLink className="w-4 h-4" strokeWidth={2.3} />
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {filteredBooks.length > 0 && (
            <section aria-labelledby="heading-libros-recomendados">
              <div className="flex items-center justify-between mb-3.5">
                <h3
                  id="heading-libros-recomendados"
                  className="font-display text-lg font-extrabold text-[#0F172A] flex items-center gap-2.5"
                >
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#0F172A] inline-block" />
                  <span>Libros Recomendados</span>
                </h3>
                <span className="font-sans text-xs font-bold text-[#0F172A]/65">
                  {filteredBooks.length}{' '}
                  {pluralize(filteredBooks.length, 'título', 'títulos')}
                </span>
              </div>

              {groupedBooks ? (
                <div className="space-y-6">
                  {groupedBooks.map((group) => (
                    <div key={group.subarea}>
                      <div className="border-l-4 border-[#008744] pl-3 py-0.5 mb-3 flex items-center justify-between">
                        <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0F172A]">
                          {group.subarea}
                        </h4>
                        <span className="font-sans text-xs font-bold text-[#0F172A]/55">
                          {group.libros.length}{' '}
                          {pluralize(group.libros.length, 'libro', 'libros')}
                        </span>
                      </div>
                      <div className="space-y-3.5">
                        {group.libros.map((libro, idx) => (
                          <div key={libro.id} className="cycle-resource-item">
                            <BookResourceCard
                              libro={libro}
                              index={idx}
                              isSignaturaCopied={copiedBookId === libro.id}
                              onCopySignatura={onCopySignatura}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3.5">
                  {filteredBooks.map((libro, idx) => (
                    <div key={libro.id} className="cycle-resource-item">
                      <BookResourceCard
                        libro={libro}
                        index={idx}
                        isSignaturaCopied={copiedBookId === libro.id}
                        onCopySignatura={onCopySignatura}
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
