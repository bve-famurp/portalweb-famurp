import { describe, it, expect, vi, beforeEach, afterEach, beforeAll } from 'vitest';
import { render, screen, waitFor, within, fireEvent } from '@testing-library/react';
import { HomePage } from '../../../pages/HomePage';
import { ConferencesPage } from '../../../pages/ConferencesPage';
import { conferenciasPort } from '../adapters';
import { ConferenceSummary } from '../types';

vi.mock('../adapters', () => ({
  conferenciasPort: {
    getConferences: vi.fn(),
    getConferenceById: vi.fn(),
  },
}));

const buildConference = (overrides: Partial<ConferenceSummary>): ConferenceSummary => ({
  idConferencia: 1,
  tituloEvento: 'Sesión Base',
  expositorPonente: 'Dr. Prueba',
  entidadEditorial: 'FAMURP',
  fechaHoraInicio: '2026-06-20T15:00:00.000Z',
  fechaHoraFin: '2026-06-20T17:00:00.000Z',
  modalidad: 'Virtual',
  ubicacion_o_Enlace: 'https://teams.microsoft.com/l/meetup-join/demo',
  asistenciaAbierta: false,
  estadoEvento: 'Publicado',
  autoPurgar30Dias: false,
  fechaCaducidadPurge: null,
  totalInscritos: 0,
  totalAsistentes: 0,
  ...overrides,
});

describe('ConferencesAgendaFlow', () => {
  const fixedNow = new Date(2026, 5, 15, 12, 0, 0);

  beforeAll(() => {
    window.scrollTo = vi.fn();
    HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue({
      clearRect: vi.fn(),
      createLinearGradient: vi.fn().mockReturnValue({ addColorStop: vi.fn() }),
      createRadialGradient: vi.fn().mockReturnValue({ addColorStop: vi.fn() }),
      beginPath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      closePath: vi.fn(),
      fill: vi.fn(),
      fillRect: vi.fn(),
    });
  });

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(fixedNow);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('filters expired conferences out of HomePage hero and prioritizes the 3 soonest active sessions', async () => {
    vi.mocked(conferenciasPort.getConferences).mockResolvedValue([
      buildConference({
        idConferencia: 10,
        tituloEvento: 'Conferencia Vencida Sin Actualizar',
        fechaHoraInicio: '2026-06-10T10:00:00.000Z',
        fechaHoraFin: '2026-06-10T12:00:00.000Z',
        estadoEvento: 'Publicado',
      }),
      buildConference({
        idConferencia: 11,
        tituloEvento: 'Cuarta Vigente Lejana',
        fechaHoraInicio: '2026-07-25T10:00:00.000Z',
        fechaHoraFin: '2026-07-25T12:00:00.000Z',
      }),
      buildConference({
        idConferencia: 12,
        tituloEvento: 'Segunda Vigente',
        fechaHoraInicio: '2026-06-22T10:00:00.000Z',
        fechaHoraFin: '2026-06-22T12:00:00.000Z',
      }),
      buildConference({
        idConferencia: 13,
        tituloEvento: 'Primera Vigente Mas Cercana',
        fechaHoraInicio: '2026-06-16T10:00:00.000Z',
        fechaHoraFin: '2026-06-16T12:00:00.000Z',
      }),
      buildConference({
        idConferencia: 14,
        tituloEvento: 'Tercera Vigente',
        fechaHoraInicio: '2026-06-29T10:00:00.000Z',
        fechaHoraFin: '2026-06-29T12:00:00.000Z',
      }),
    ]);

    render(<HomePage onNavigate={vi.fn()} />);

    await waitFor(() => {
      expect(screen.getByText('Primera Vigente Mas Cercana')).toBeInTheDocument();
    });

    expect(conferenciasPort.getConferences).toHaveBeenCalledWith(fixedNow.toISOString());
    expect(screen.queryByText('Conferencia Vencida Sin Actualizar')).not.toBeInTheDocument();
    expect(screen.queryByText('Cuarta Vigente Lejana')).not.toBeInTheDocument();

    const firstHeading = screen.getByText('Primera Vigente Mas Cercana');
    const secondHeading = screen.getByText('Segunda Vigente');
    const thirdHeading = screen.getByText('Tercera Vigente');
    expect(firstHeading.compareDocumentPosition(secondHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(secondHeading.compareDocumentPosition(thirdHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('shows polished empty state in HomePage hero when port returns only past conferences without out-of-scope copy', async () => {
    vi.mocked(conferenciasPort.getConferences).mockResolvedValue([
      buildConference({
        idConferencia: 20,
        tituloEvento: 'Evento Ya Terminado',
        fechaHoraInicio: '2026-06-01T09:00:00.000Z',
        fechaHoraFin: '2026-06-01T11:00:00.000Z',
        estadoEvento: 'Publicado',
      }),
    ]);

    render(<HomePage onNavigate={vi.fn()} />);

    await waitFor(() => {
      expect(screen.getByText('No hay conferencias próximas por ahora')).toBeInTheDocument();
    });

    expect(screen.queryByText('Evento Ya Terminado')).not.toBeInTheDocument();
    expect(screen.queryByText(/ALFIN/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Solicitar capacitación/i)).not.toBeInTheDocument();
  });

  it('separates Vigentes and Pasadas in descending order on ConferencesPage and keeps past events visible when 0 are active', async () => {
    vi.mocked(conferenciasPort.getConferences).mockResolvedValue([
      buildConference({
        idConferencia: 31,
        tituloEvento: 'Pasada Inicio de Mes',
        fechaHoraInicio: '2026-06-03T15:00:00.000Z',
        fechaHoraFin: '2026-06-03T17:00:00.000Z',
        estadoEvento: 'Publicado',
      }),
      buildConference({
        idConferencia: 32,
        tituloEvento: 'Pasada Reciente de Mes',
        fechaHoraInicio: '2026-06-12T15:00:00.000Z',
        fechaHoraFin: '2026-06-12T17:00:00.000Z',
        estadoEvento: 'Finalizada',
      }),
    ]);

    render(<ConferencesPage />);

    await waitFor(() => {
      expect(screen.getByText('No hay conferencias vigentes en este mes')).toBeInTheDocument();
    });

    const pasadasHeading = screen.getByRole('heading', { name: 'Conferencias Pasadas' });
    const pasadasSection = pasadasHeading.closest('section') as HTMLElement;
    expect(pasadasSection).not.toBeNull();

    const recentPast = within(pasadasSection).getByText('Pasada Reciente de Mes');
    const olderPast = within(pasadasSection).getByText('Pasada Inicio de Mes');
    expect(recentPast.compareDocumentPosition(olderPast) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    expect(within(pasadasSection).queryByText('Unirse a la Sesión')).not.toBeInTheDocument();
    expect(within(pasadasSection).getAllByText('Evento Concluido')).toHaveLength(2);
  });

  it('allows navigating back across past months of the current academic year and locks at January', async () => {
    vi.setSystemTime(new Date(2026, 1, 15, 12, 0, 0));
    vi.mocked(conferenciasPort.getConferences).mockResolvedValue([]);

    render(<ConferencesPage />);

    await waitFor(() => {
      expect(conferenciasPort.getConferences).toHaveBeenCalledTimes(1);
    });

    const prevButton = screen.getByTitle('Mes anterior');
    expect(prevButton).not.toBeDisabled();

    fireEvent.click(prevButton);

    await waitFor(() => {
      expect(conferenciasPort.getConferences).toHaveBeenCalledTimes(2);
    });

    const lastCallArgs = vi.mocked(conferenciasPort.getConferences).mock.calls[1];
    expect(lastCallArgs[0]).toBe('2026-01-01T00:00:00.000Z');
    expect(lastCallArgs[1]).toBe('2026-01-31T23:59:59.999Z');

    const lockedPrevButton = screen.getByTitle('Límite: año académico actual');
    expect(lockedPrevButton).toBeDisabled();
  });
});
