import React, { useState, useEffect, useMemo, useRef } from 'react';
import { CalendarDays, Clock, History } from 'lucide-react';
import {
  conferenciasPort,
  ConferenceSummary,
  ConferenceMonthlyCalendar,
  ConferenceCard,
  partitionConferences,
  getAcademicYearStartDate,
} from '../features/conferences';
import { Pagination } from '../components/common/Pagination';
import { HeartbeatLoader } from '../components/common/HeartbeatLoader';
import { useGsapEntrance } from '../utils/useGsapEntrance';

export const ConferencesPage: React.FC = () => {
  const [conferences, setConferences] = useState<ConferenceSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const today = new Date();
  const [viewDate, setViewDate] = useState<Date>(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [vigentesPage, setVigentesPage] = useState(1);
  const [pasadasPage, setPasadasPage] = useState(1);
  const ITEMS_PER_PAGE = 3;

  const minDate = getAcademicYearStartDate(today);
  const canGoPrev =
    viewDate.getFullYear() > minDate.getFullYear() ||
    (viewDate.getFullYear() === minDate.getFullYear() && viewDate.getMonth() > minDate.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrev) return;
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    setVigentesPage(1);
    setPasadasPage(1);
  };

  const handleNextMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    setVigentesPage(1);
    setPasadasPage(1);
  };

  const monthCacheRef = useRef<Map<string, { data: ConferenceSummary[]; expiresAt: number }>>(
    new Map()
  );

  useEffect(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const cacheKey = `${year}-${month}`;
    const cached = monthCacheRef.current.get(cacheKey);
    const now = Date.now();

    if (cached && now < cached.expiresAt) {
      setConferences(cached.data);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    let isActive = true;

    const loadConferencesForMonth = async () => {
      setIsLoading(true);
      const startOfMonth = new Date(Date.UTC(year, month, 1, 0, 0, 0, 0)).toISOString();
      const endOfMonth = new Date(Date.UTC(year, month + 1, 0, 23, 59, 59, 999)).toISOString();

      try {
        const data = await conferenciasPort.getConferences(
          startOfMonth,
          endOfMonth,
          controller.signal
        );
        if (!isActive) return;
        const normalized = data || [];
        monthCacheRef.current.set(cacheKey, {
          data: normalized,
          expiresAt: Date.now() + 3 * 60 * 1000,
        });
        setConferences(normalized);
      } catch (err) {
        if (!isActive || (err instanceof DOMException && err.name === 'AbortError')) {
          return;
        }
        setConferences([]);
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    loadConferencesForMonth();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [viewDate]);

  const handleCopyShareLink = (conf: ConferenceSummary) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#conferencias`;
    const shareText = `${conf.tituloEvento} | ${conf.expositorPonente} (${conf.ubicacion_o_Enlace || 'Auditorio FAMURP'})`;
    if (navigator.share) {
      navigator.share({
        title: conf.tituloEvento,
        text: shareText,
        url: shareUrl,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`${shareText}\n${shareUrl}`).then(() => {
        setCopiedId(conf.idConferencia);
        setTimeout(() => setCopiedId(null), 2500);
      });
    }
  };

  const { vigentes, pasadas } = useMemo(
    () => partitionConferences(conferences),
    [conferences]
  );

  const totalVigentesPages = Math.ceil(vigentes.length / ITEMS_PER_PAGE) || 1;
  const paginatedVigentes = vigentes.slice(
    (vigentesPage - 1) * ITEMS_PER_PAGE,
    vigentesPage * ITEMS_PER_PAGE
  );

  const totalPasadasPages = Math.ceil(pasadas.length / ITEMS_PER_PAGE) || 1;
  const paginatedPasadas = pasadas.slice(
    (pasadasPage - 1) * ITEMS_PER_PAGE,
    pasadasPage * ITEMS_PER_PAGE
  );

  const conferenceListRef = useRef<HTMLDivElement>(null);
  const pageKey = `${vigentesPage}-${pasadasPage}-${viewDate.getTime()}-${paginatedVigentes.map((c) => c.idConferencia).join('|')}-${paginatedPasadas.map((c) => c.idConferencia).join('|')}`;

  useGsapEntrance(
    conferenceListRef,
    '.conference-card-item',
    [pageKey],
    {
      x: -70,
      blur: 6,
      duration: 0.85,
      stagger: 0.12,
    }
  );

  return (
    <div className="w-full pb-20 overflow-x-hidden">
      <main className="max-w-[1280px] mx-auto px-6 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 flex flex-col gap-6 order-2 lg:order-1">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">
                  Próximas Actividades
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Capacitaciones, talleres de investigación y conferencias médicas del mes
                </p>
              </div>
            </div>

            {isLoading ? (
              <div className="bg-white rounded-lg shadow-sm p-12 flex flex-col items-center justify-center">
                <HeartbeatLoader label="Cargando contenido..." />
              </div>
            ) : conferences.length === 0 ? (
              <div className="bg-white p-10 text-center">
                <CalendarDays className="w-9 h-9 text-[#008744] mx-auto mb-3" />
                <h3 className="font-display font-extrabold text-lg text-slate-900 mb-1.5">
                  No hay conferencias vigentes en este mes
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  No se registran actividades programadas ni pasadas en este mes. Puedes explorar otros meses del año académico usando el calendario.
                </p>
              </div>
            ) : (
              <div ref={conferenceListRef} className="flex flex-col gap-10">
                <section aria-labelledby="heading-conferencias-vigentes" className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#008744] shrink-0" />
                    <h3
                      id="heading-conferencias-vigentes"
                      className="font-display text-base sm:text-lg font-extrabold text-slate-900"
                    >
                      Conferencias Vigentes
                    </h3>
                  </div>

                  {vigentes.length === 0 ? (
                    <div className="bg-white py-6 px-4 text-center flex flex-col items-center justify-center">
                      <CalendarDays className="w-8 h-8 text-[#008744] mb-2.5" />
                      <p className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                        No hay conferencias vigentes en este mes
                      </p>
                      <p className="font-sans text-xs sm:text-sm text-slate-600 mt-1 max-w-md leading-relaxed">
                        Puedes revisar debajo el historial de conferencias realizadas en este periodo.
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-5">
                      {paginatedVigentes.map((conf) => (
                        <div key={conf.idConferencia} className="conference-card-item">
                          <ConferenceCard
                            conf={conf}
                            isCopied={copiedId === conf.idConferencia}
                            onCopyShareLink={handleCopyShareLink}
                          />
                        </div>
                      ))}

                      <Pagination
                        currentPage={vigentesPage}
                        totalPages={totalVigentesPages}
                        totalItems={vigentes.length}
                        itemsPerPage={ITEMS_PER_PAGE}
                        itemName="conferencias vigentes"
                        onPageChange={setVigentesPage}
                      />
                    </div>
                  )}
                </section>

                {pasadas.length > 0 && (
                  <section aria-labelledby="heading-conferencias-pasadas" className="flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <History className="w-5 h-5 text-[#0F172A] shrink-0" />
                      <h3
                        id="heading-conferencias-pasadas"
                        className="font-display text-base sm:text-lg font-extrabold text-slate-900"
                      >
                        Conferencias Pasadas
                      </h3>
                    </div>

                    <div className="flex flex-col gap-5">
                      {paginatedPasadas.map((conf) => (
                        <div key={conf.idConferencia} className="conference-card-item">
                          <ConferenceCard
                            conf={conf}
                            isCopied={copiedId === conf.idConferencia}
                            onCopyShareLink={handleCopyShareLink}
                          />
                        </div>
                      ))}

                      <Pagination
                        currentPage={pasadasPage}
                        totalPages={totalPasadasPages}
                        totalItems={pasadas.length}
                        itemsPerPage={ITEMS_PER_PAGE}
                        itemName="conferencias pasadas"
                        onPageChange={setPasadasPage}
                      />
                    </div>
                  </section>
                )}
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-6 order-1 lg:order-2">
            <ConferenceMonthlyCalendar
              viewDate={viewDate}
              conferences={conferences}
              canGoPrev={canGoPrev}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />
          </aside>
        </div>
      </main>
    </div>
  );
};
