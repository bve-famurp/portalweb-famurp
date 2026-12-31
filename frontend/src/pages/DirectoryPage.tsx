import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { BookOpen, RotateCcw } from 'lucide-react';
import { HeartbeatLoader } from '../components/common/HeartbeatLoader';
import {
  MedicalDatabase,
  basesDeDatosPort,
  DatabaseSkeletonGrid,
  DatabaseAccordionCard,
  DatabaseMasonry,
  DirectoryFilters,
  DatabaseSearchBar,
} from '../features/databases';
import { normalizeText } from '../utils/textUtils';

interface DirectoryPageProps {
  initialSearchQuery?: string;
}

export const DirectoryPage: React.FC<DirectoryPageProps> = ({ initialSearchQuery = '' }) => {
  const [databases, setDatabases] = useState<MedicalDatabase[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSkeletonExiting, setIsSkeletonExiting] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(true);
  const skeletonTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isLiveConnected, setIsLiveConnected] = useState(false);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [licenseFilter, setLicenseFilter] = useState<'all' | 'subscription' | 'open'>('all');
  const [hasMobileAppFilter, setHasMobileAppFilter] = useState(false);
  const [selectedCursoIds, setSelectedCursoIds] = useState<number[]>([]);
  const [expandedDbIds, setExpandedDbIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (initialSearchQuery !== undefined) {
      setSearchQuery(initialSearchQuery);
    }
  }, [initialSearchQuery]);

  useEffect(() => {
    return () => {
      if (skeletonTimerRef.current) {
        clearTimeout(skeletonTimerRef.current);
      }
    };
  }, []);

  const loadLiveDatabases = useCallback(async () => {
    try {
      setIsLoading(true);
      setShowSkeleton(true);
      setIsSkeletonExiting(false);
      const data = await basesDeDatosPort.getDatabases();
      if (data && data.length > 0) {
        setDatabases(data);
        setIsLiveConnected(true);
      } else {
        setDatabases([]);
        setIsLiveConnected(false);
      }
    } catch {
      setDatabases([]);
      setIsLiveConnected(false);
    } finally {
      setIsLoading(false);
      setIsSkeletonExiting(true);
      if (skeletonTimerRef.current) {
        clearTimeout(skeletonTimerRef.current);
      }
      skeletonTimerRef.current = setTimeout(() => {
        setShowSkeleton(false);
        setIsSkeletonExiting(false);
      }, 350);
    }
  }, []);

  useEffect(() => {
    loadLiveDatabases();
  }, [loadLiveDatabases]);

  const toggleExpand = useCallback((id: string) => {
    setExpandedDbIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const scrollToTopIfScrolled = useCallback(() => {
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function' && window.scrollY > 80) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleLicenseFilterChange = useCallback(
    (value: 'all' | 'subscription' | 'open') => {
      setLicenseFilter(value);
      scrollToTopIfScrolled();
    },
    [scrollToTopIfScrolled]
  );

  const handleHasMobileAppFilterChange = useCallback(
    (value: boolean) => {
      setHasMobileAppFilter(value);
      scrollToTopIfScrolled();
    },
    [scrollToTopIfScrolled]
  );

  const handleSelectedCursoIdsChange = useCallback(
    (cursoIds: number[]) => {
      setSelectedCursoIds(cursoIds);
      scrollToTopIfScrolled();
    },
    [scrollToTopIfScrolled]
  );

  const handleResetFilters = useCallback(() => {
    setLicenseFilter('all');
    setHasMobileAppFilter(false);
    setSelectedCursoIds([]);
    setSearchQuery('');
    scrollToTopIfScrolled();
  }, [scrollToTopIfScrolled]);

  const hasActiveFilters =
    licenseFilter !== 'all' ||
    hasMobileAppFilter ||
    selectedCursoIds.length > 0 ||
    searchQuery.trim() !== '';

  const searchableDatabases = useMemo(
    () =>
      databases.map((db) => ({
        db,
        searchFields: [
          normalizeText(db.title),
          normalizeText(db.description),
          normalizeText(db.accessType),
          ...db.cursos.map((c) => normalizeText(c.nombreCurso)),
          ...db.cursos.map((c) => (c.codigoCurso ? normalizeText(c.codigoCurso) : '')),
        ].filter(Boolean),
        cursoIds: new Set(db.cursos.map((c) => c.idCurso)),
      })),
    [databases]
  );

  const filteredDbs = useMemo(() => {
    const q = normalizeText(searchQuery);
    return searchableDatabases
      .filter(({ db, searchFields, cursoIds }) => {
        const matchesSearch = !q || searchFields.some((field) => field.includes(q));

        const matchesLicense =
          licenseFilter === 'all' ||
          (licenseFilter === 'subscription' && db.accessType === 'Suscripción URP') ||
          (licenseFilter === 'open' && db.accessType !== 'Suscripción URP');

        const matchesMobileApp =
          !hasMobileAppFilter || db.hasMobileApp === true;

        const matchesAsignaturas =
          selectedCursoIds.length === 0 ||
          selectedCursoIds.some((id) => cursoIds.has(id));

        return matchesSearch && matchesLicense && matchesMobileApp && matchesAsignaturas;
      })
      .map(({ db }) => db);
  }, [searchableDatabases, searchQuery, licenseFilter, hasMobileAppFilter, selectedCursoIds]);

  const renderCard = useCallback((db: MedicalDatabase) => (
    <DatabaseAccordionCard
      key={db.id}
      database={db}
      isExpanded={expandedDbIds.has(db.id)}
      onToggle={toggleExpand}
    />
  ), [expandedDbIds, toggleExpand]);

  return (
    <div className="w-full pb-20">
      <main className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          <aside className="lg:col-span-1 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="directory-title-search"
                className="font-display font-bold text-xs uppercase tracking-wider text-slate-800"
              >
                Filtrar por título
              </label>
              <DatabaseSearchBar
                variant="compact"
                id="directory-title-search"
                name="titleSearch"
                searchTerm={searchQuery}
                onSearchChange={setSearchQuery}
                placeholder="Buscar base de datos..."
              />
            </div>

            <DirectoryFilters
              licenseFilter={licenseFilter}
              onLicenseFilterChange={handleLicenseFilterChange}
              hasMobileAppFilter={hasMobileAppFilter}
              onHasMobileAppFilterChange={handleHasMobileAppFilterChange}
              selectedCursoIds={selectedCursoIds}
              onSelectedCursoIdsChange={handleSelectedCursoIdsChange}
              onResetFilters={handleResetFilters}
            />
          </aside>

          <section className="lg:col-span-3 flex flex-col gap-5">
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-display font-extrabold text-base sm:text-xl text-slate-900 flex items-center gap-2">
                  {isLoading ? (
                    <>
                      <span>Cargando...</span>
                      <HeartbeatLoader size="sm" showLabel={false} />
                    </>
                  ) : (
                    `Mostrando recursos (${filteredDbs.length})`
                  )}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Haz clic en cualquier plataforma para desplegar su ficha técnica completa, tutorial de acceso remoto y enlace directo.
                </p>
              </div>
            </div>

            <div className="relative w-full min-h-[300px]">
              {showSkeleton && (
                <div
                  className={`w-full transition-opacity duration-300 ease-out ${
                    isSkeletonExiting
                      ? 'absolute inset-0 z-10 pointer-events-none opacity-0'
                      : 'relative z-0 opacity-100'
                  }`}
                >
                  <DatabaseSkeletonGrid count={9} />
                </div>
              )}

              {!isLoading && filteredDbs.length > 0 && (
                <div className="w-full transition-opacity duration-300 ease-out opacity-100">
                  <DatabaseMasonry
                    items={filteredDbs}
                    renderItem={renderCard}
                    ease="power2.out"
                    duration={0.5}
                    stagger={0.03}
                    animateFrom="bottom"
                    blurToFocus={false}
                  />
                </div>
              )}

              {!isLoading && filteredDbs.length === 0 && (
                <div className="py-16 px-6 text-center text-slate-500 bg-white rounded-lg border border-slate-200 shadow-sm">
                  <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                  <p className="text-base font-bold text-slate-800">No se encontraron recursos</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {isLiveConnected
                      ? 'Prueba con otra palabra clave o limpia los filtros aplicados.'
                      : 'No se pudo establecer conexión con el catálogo de bases de datos médicas.'}
                  </p>
                  {isLiveConnected && hasActiveFilters && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00A859] hover:bg-[#008744] text-white border-2 border-[#0F172A] tactile-btn-green font-sans text-xs font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Limpiar filtros</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
