export interface ConferenceTimeWindow {
  fechaHoraInicio: string;
  fechaHoraFin: string;
  estadoEvento: string;
}

export interface PartitionedConferences<T extends ConferenceTimeWindow> {
  vigentes: T[];
  pasadas: T[];
}

const parseTimestamp = (isoDate: string): number => {
  const time = new Date(isoDate).getTime();
  return Number.isNaN(time) ? Number.NaN : time;
};

export const isConferenceActive = (
  conf: ConferenceTimeWindow,
  nowMs: number = Date.now()
): boolean => {
  if (conf.estadoEvento.trim().toLowerCase() === 'finalizada') {
    return false;
  }

  const endMs = parseTimestamp(conf.fechaHoraFin);
  if (!Number.isNaN(endMs)) {
    return endMs >= nowMs;
  }

  const startMs = parseTimestamp(conf.fechaHoraInicio);
  return !Number.isNaN(startMs) && startMs >= nowMs;
};

export const sortConferencesByDateDesc = <
  T extends Pick<ConferenceTimeWindow, 'fechaHoraInicio'>,
>(
  list: readonly T[]
): T[] => {
  return [...list].sort((a, b) => {
    const aMs = parseTimestamp(a.fechaHoraInicio);
    const bMs = parseTimestamp(b.fechaHoraInicio);
    const aInvalid = Number.isNaN(aMs);
    const bInvalid = Number.isNaN(bMs);
    if (aInvalid && bInvalid) return 0;
    if (aInvalid) return 1;
    if (bInvalid) return -1;
    return bMs - aMs;
  });
};

export const sortConferencesByDateAsc = <
  T extends Pick<ConferenceTimeWindow, 'fechaHoraInicio'>,
>(
  list: readonly T[]
): T[] => {
  return [...list].sort((a, b) => {
    const aMs = parseTimestamp(a.fechaHoraInicio);
    const bMs = parseTimestamp(b.fechaHoraInicio);
    const aInvalid = Number.isNaN(aMs);
    const bInvalid = Number.isNaN(bMs);
    if (aInvalid && bInvalid) return 0;
    if (aInvalid) return 1;
    if (bInvalid) return -1;
    return aMs - bMs;
  });
};

export const partitionConferences = <T extends ConferenceTimeWindow>(
  list: readonly T[],
  nowMs: number = Date.now()
): PartitionedConferences<T> => {
  const vigentes: T[] = [];
  const pasadas: T[] = [];

  for (const item of list) {
    if (isConferenceActive(item, nowMs)) {
      vigentes.push(item);
    } else {
      pasadas.push(item);
    }
  }

  return {
    vigentes: sortConferencesByDateDesc(vigentes),
    pasadas: sortConferencesByDateDesc(pasadas),
  };
};

export const getAcademicYearStartDate = (referenceDate: Date = new Date()): Date => {
  return new Date(referenceDate.getFullYear(), 0, 1);
};
