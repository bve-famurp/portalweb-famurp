import { describe, it, expect } from 'vitest';
import {
  isConferenceActive,
  sortConferencesByDateDesc,
  sortConferencesByDateAsc,
  partitionConferences,
  getAcademicYearStartDate,
  type ConferenceTimeWindow,
} from '../utils/conferenceFilters';

interface TestConference extends ConferenceTimeWindow {
  id: number;
  title: string;
}

describe('conferenceFilters', () => {
  const NOW = new Date('2026-06-15T12:00:00.000Z').getTime();

  it('classifies a conference as inactive when fechaHoraFin already passed even if backend still reports Publicado', () => {
    const staleBackendEvent: ConferenceTimeWindow = {
      fechaHoraInicio: '2026-06-15T08:00:00.000Z',
      fechaHoraFin: '2026-06-15T10:00:00.000Z',
      estadoEvento: 'Publicado',
    };

    expect(isConferenceActive(staleBackendEvent, NOW)).toBe(false);
  });

  it('classifies a conference as inactive when estadoEvento is Finalizada even if fechaHoraFin is in the future', () => {
    const earlyClosedEvent: ConferenceTimeWindow = {
      fechaHoraInicio: '2026-06-20T15:00:00.000Z',
      fechaHoraFin: '2026-06-20T17:00:00.000Z',
      estadoEvento: '  finalizada ',
    };

    expect(isConferenceActive(earlyClosedEvent, NOW)).toBe(false);
  });

  it('keeps an in-progress conference active until fechaHoraFin passes', () => {
    const ongoingEvent: ConferenceTimeWindow = {
      fechaHoraInicio: '2026-06-15T11:30:00.000Z',
      fechaHoraFin: '2026-06-15T12:30:00.000Z',
      estadoEvento: 'Publicado',
    };

    expect(isConferenceActive(ongoingEvent, NOW)).toBe(true);
  });

  it('falls back to fechaHoraInicio when fechaHoraFin is malformed and treats totally invalid dates as inactive', () => {
    const futureFallback: ConferenceTimeWindow = {
      fechaHoraInicio: '2026-06-16T10:00:00.000Z',
      fechaHoraFin: 'invalid-date',
      estadoEvento: 'Publicado',
    };
    const bothInvalid: ConferenceTimeWindow = {
      fechaHoraInicio: 'not-a-date',
      fechaHoraFin: '',
      estadoEvento: 'Publicado',
    };

    expect(isConferenceActive(futureFallback, NOW)).toBe(true);
    expect(isConferenceActive(bothInvalid, NOW)).toBe(false);
  });

  it('partitions conferences into vigentes and pasadas both sorted descending without mutating the source array', () => {
    const source: TestConference[] = [
      {
        id: 1,
        title: 'Pasada antigua',
        fechaHoraInicio: '2026-06-02T14:00:00.000Z',
        fechaHoraFin: '2026-06-02T16:00:00.000Z',
        estadoEvento: 'Publicado',
      },
      {
        id: 2,
        title: 'Vigente proxima',
        fechaHoraInicio: '2026-06-18T14:00:00.000Z',
        fechaHoraFin: '2026-06-18T16:00:00.000Z',
        estadoEvento: 'Publicado',
      },
      {
        id: 3,
        title: 'Pasada reciente',
        fechaHoraInicio: '2026-06-14T14:00:00.000Z',
        fechaHoraFin: '2026-06-14T16:00:00.000Z',
        estadoEvento: 'Finalizada',
      },
      {
        id: 4,
        title: 'Vigente lejana',
        fechaHoraInicio: '2026-06-28T14:00:00.000Z',
        fechaHoraFin: '2026-06-28T16:00:00.000Z',
        estadoEvento: 'Publicado',
      },
    ];
    const snapshotIds = source.map((item) => item.id);

    const { vigentes, pasadas } = partitionConferences(source, NOW);

    expect(source.map((item) => item.id)).toEqual(snapshotIds);
    expect(vigentes.map((item) => item.id)).toEqual([4, 2]);
    expect(pasadas.map((item) => item.id)).toEqual([3, 1]);
  });

  it('sorts upcoming conferences ascending so soonest events are prioritized and pushes invalid dates to the end', () => {
    const items = [
      { id: 'invalid', fechaHoraInicio: 'bad-date' },
      { id: 'later', fechaHoraInicio: '2026-07-10T10:00:00.000Z' },
      { id: 'sooner', fechaHoraInicio: '2026-06-16T09:00:00.000Z' },
    ];

    expect(sortConferencesByDateAsc(items).map((i) => i.id)).toEqual([
      'sooner',
      'later',
      'invalid',
    ]);
    expect(sortConferencesByDateDesc(items).map((i) => i.id)).toEqual([
      'later',
      'sooner',
      'invalid',
    ]);
  });

  it('anchors academic year start to January 1st of the reference date year', () => {
    const start = getAcademicYearStartDate(new Date(2026, 10, 20));
    expect(start.getFullYear()).toBe(2026);
    expect(start.getMonth()).toBe(0);
    expect(start.getDate()).toBe(1);
  });
});
