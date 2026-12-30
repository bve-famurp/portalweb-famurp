import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import {
  recursosPorCicloPort,
  computeCicloResumen,
  CollectionSummaryCard,
  CycleSidebarAccordion,
  SubjectResourcesDetail,
  type CicloRecursos,
  type ResourceFilterTab,
} from '../features/cycleResources';

export const CycleResourcesPage: React.FC = () => {
  const [ciclos, setCiclos] = useState<CicloRecursos[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCycleId, setSelectedCycleId] = useState<string>('');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [openCycleIds, setOpenCycleIds] = useState<Set<string>>(() => new Set());
  const [activeTab, setActiveTab] = useState<ResourceFilterTab>('todos');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [copiedBookId, setCopiedBookId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let isMounted = true;
    const loadCiclos = async () => {
      setIsLoading(true);
      try {
        const data = await recursosPorCicloPort.getCiclos();
        if (!isMounted) return;
        setCiclos(data);
        if (data.length > 0) {
          const firstCycle = data[0];
          const firstSubject = firstCycle.asignaturas[0];
          setSelectedCycleId(firstCycle.id);
          setSelectedSubjectId(firstSubject ? firstSubject.id : '');
          setOpenCycleIds(new Set([firstCycle.id]));
        }
      } catch {
        if (isMounted) {
          setCiclos([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadCiclos();
    return () => {
      isMounted = false;
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const selectedPair = useMemo(() => {
    for (const ciclo of ciclos) {
      for (const asignatura of ciclo.asignaturas) {
        if (asignatura.id === selectedSubjectId) {
          return { ciclo, asignatura };
        }
      }
    }
    const fallbackCycle = ciclos[0];
    if (!fallbackCycle || fallbackCycle.asignaturas.length === 0) {
      return null;
    }
    return { ciclo: fallbackCycle, asignatura: fallbackCycle.asignaturas[0] };
  }, [ciclos, selectedSubjectId]);

  const activeCycleResumen = useMemo(() => {
    if (!selectedPair) {
      return { totalAsignaturas: 0, totalRevistas: 0, totalLibros: 0 };
    }
    return computeCicloResumen(selectedPair.ciclo);
  }, [selectedPair]);

  const handleToggleCycle = (cicloId: string) => {
    setOpenCycleIds((prev) => {
      const next = new Set(prev);
      if (next.has(cicloId)) {
        next.delete(cicloId);
      } else {
        next.add(cicloId);
      }
      return next;
    });
  };

  const handleToggleAllCycles = () => {
    const allOpen =
      ciclos.length > 0 && ciclos.every((ciclo) => openCycleIds.has(ciclo.id));
    if (allOpen) {
      const keepId = selectedCycleId || ciclos[0]?.id;
      setOpenCycleIds(keepId ? new Set([keepId]) : new Set());
    } else {
      setOpenCycleIds(new Set(ciclos.map((ciclo) => ciclo.id)));
    }
  };

  const scrollToTopIfScrolled = () => {
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function' && window.scrollY > 80) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectSubject = (cicloId: string, asignaturaId: string) => {
    setSelectedCycleId(cicloId);
    setSelectedSubjectId(asignaturaId);
    setOpenCycleIds((prev) => {
      const next = new Set(prev);
      next.add(cicloId);
      return next;
    });
    setActiveTab('todos');
    setMobileSidebarOpen(false);
    scrollToTopIfScrolled();
  };

  const handleTabChange = (tab: ResourceFilterTab) => {
    setActiveTab(tab);
    scrollToTopIfScrolled();
  };

  const handleCopySignatura = (libroId: string, signatura: string) => {
    const markCopied = () => {
      setCopiedBookId(libroId);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedBookId(null);
        copyTimerRef.current = null;
      }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(signatura)
        .then(markCopied)
        .catch(markCopied);
    } else {
      markCopied();
    }
  };

  if (isLoading) {
    return (
      <main className="max-w-[1280px] w-full mx-auto px-6 sm:px-8 pt-10 pb-20">
        <div className="bg-white rounded-xl p-12 flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-8 h-8 text-[#008744] animate-spin" />
          <p className="font-sans text-xs font-bold text-[#0F172A]/70">
            Cargando recursos por ciclo...
          </p>
        </div>
      </main>
    );
  }

  if (!selectedPair) {
    return (
      <main className="max-w-[1280px] w-full mx-auto px-6 sm:px-8 pt-10 pb-20">
        <div className="bg-white rounded-xl border-2 border-[#0F172A] shadow-urp-brutal p-10 text-center">
          <p className="font-display text-lg font-extrabold text-[#0F172A]">
            No hay recursos bibliográficos disponibles por el momento
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-[1280px] w-full mx-auto px-6 sm:px-8 pt-6 sm:pt-8 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside
          className="lg:col-span-4"
          aria-label="Navegación de ciclos y asignaturas"
        >
          <div className="lg:hidden mb-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen((prev) => !prev)}
              aria-expanded={mobileSidebarOpen}
              className="w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border-2 border-[#0F172A] bg-white shadow-[3px_3px_0px_#0F172A] text-left cursor-pointer"
            >
              <div className="min-w-0">
                <span className="block font-sans text-[11px] font-bold uppercase tracking-wider text-[#008744]">
                  Asignatura seleccionada
                </span>
                <span className="block font-display text-sm font-extrabold text-[#0F172A] truncate">
                  {selectedPair.ciclo.etiqueta} &mdash; {selectedPair.asignatura.nombre}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0F172A] text-white font-sans text-xs font-bold shrink-0">
                <span>Cambiar</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileSidebarOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>
          </div>

          <div
            className={`${
              mobileSidebarOpen ? 'flex flex-col' : 'hidden lg:flex lg:flex-col'
            } gap-4`}
          >
            <CollectionSummaryCard
              etiquetaCiclo={selectedPair.ciclo.etiqueta}
              resumen={activeCycleResumen}
            />

            <CycleSidebarAccordion
              ciclos={ciclos}
              selectedSubjectId={selectedPair.asignatura.id}
              openCycleIds={openCycleIds}
              onToggleCycle={handleToggleCycle}
              onToggleAllCycles={handleToggleAllCycles}
              onSelectSubject={handleSelectSubject}
            />
          </div>
        </aside>

        <section
          className="lg:col-span-8 min-w-0"
          aria-label="Detalle de recursos bibliográficos"
        >
          <SubjectResourcesDetail
            ciclo={selectedPair.ciclo}
            asignatura={selectedPair.asignatura}
            activeTab={activeTab}
            copiedBookId={copiedBookId}
            onTabChange={handleTabChange}
            onCopySignatura={handleCopySignatura}
          />
        </section>
      </div>
    </main>
  );
};
