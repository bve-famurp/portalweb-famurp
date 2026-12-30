import React, { useState, useEffect, useMemo, useRef } from 'react';
import { CalendarDays, Loader2, Clock, History } from 'lucide-react';
import {
  conferenciasPort,
  ConferenceSummary,
  ConferenceMonthlyCalendar,
  ConferenceCard,
  partitionConferences,
  getAcademicYearStartDate,
} from '../features/conferences';
import { Pagination } from '../components/common/Pagination';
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

  const loadConferencesForMonth = async (date: Date) => {
    setIsLoading(true);
    const year = date.getFullYear();
    const month = date.getMonth();
    const startOfMonth = new Date(Date.UTC(year, month, 1, 0, 0, 0, 0)).toISOString();
    const endOfMonth = new Date(Date.UTC(year, month + 1, 0, 23, 59, 59, 999)).toISOString();

    try {
      const data = await conferenciasPort.getConferences(startOfMonth, endOfMonth);
      setConferences(data || []);
    } catch {
      setConferences([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadConferencesForMonth(viewDate);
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
              <div className="bg-white rounded-lg shadow-sm p-12 flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-8 h-8 text-[#008744] animate-spin" />
                <p className="text-xs font-bold text-slate-600">Cargando actividades del mes...</p>
              </div>
            ) : conferences.length === 0 ? (
              <div className="bg-white rounded-tl-[24px] rounded-br-[24px] rounded-tr-lg rounded-bl-lg border-2 border-[#0F172A] shadow-urp-brutal p-10 text-center">
                <div className="w-14 h-14 rounded-xl bg-[#0F172A] text-[#8CF9A9] border-2 border-[#0F172A] flex items-center justify-center mx-auto mb-3.5 shadow-[3px_3px_0px_#008744]">
                  <CalendarDays className="w-7 h-7" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-slate-900 mb-1.5">
                  No hay conferencias vigentes en este mes
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  No se registran actividades programadas ni pasadas en este mes. Puedes explorar otros meses del año académico usando el calendario.
                </p>
              </div>
            ) : (
              <div ref={conferenceListRef} className="flex flex-col gap-8">
                <section aria-labelledby="heading-conferencias-vigentes" className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#008744]/10 border border-[#008744]/25 text-[#008744]">
                        <Clock className="w-4 h-4" />
                      </span>
                      <h3
                        id="heading-conferencias-vigentes"
                        className="font-display text-base sm:text-lg font-extrabold text-slate-900"
                      >
                        Conferencias Vigentes
                      </h3>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md border border-[#008744]/30 bg-[#008744]/10 text-[#008744] font-sans text-xs font-bold">
                      {vigentes.length}
                    </span>
                  </div>

                  {vigentes.length === 0 ? (
                    <div className="rounded-xl border border-[#0F172A]/20 bg-white px-5 py-4 flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-[#0F172A] text-[#8CF9A9] flex items-center justify-center shrink-0">
                        <CalendarDays className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-extrabold text-slate-900">
                          No hay conferencias vigentes en este mes
                        </p>
                        <p className="font-sans text-xs text-slate-600 mt-0.5">
                          Puedes revisar debajo el historial de conferencias realizadas en este periodo.
                        </p>
                      </div>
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
                  <section aria-labelledby="heading-conferencias-pasadas" className="flex flex-col gap-4 pt-2 border-t border-slate-200">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#020617] text-white">
                          <History className="w-4 h-4" />
                        </span>
                        <h3
                          id="heading-conferencias-pasadas"
                          className="font-display text-base sm:text-lg font-extrabold text-slate-900"
                        >
                          Conferencias Pasadas
                        </h3>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md border border-[#0F172A]/20 bg-white text-[#0F172A] font-sans text-xs font-bold">
                        {pasadas.length}
                      </span>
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
