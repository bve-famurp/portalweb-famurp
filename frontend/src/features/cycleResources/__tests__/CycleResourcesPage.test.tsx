import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import { render, screen, waitFor, fireEvent, within } from '@testing-library/react';
import { App } from '../../../App';
import { CycleResourcesPage } from '../../../pages/CycleResourcesPage';
import { recursosPorCicloPort } from '../adapters';
import type { CicloRecursos } from '../types/cycleResources.types';

vi.mock('../adapters', () => ({
  recursosPorCicloPort: {
    getCiclos: vi.fn(),
    getCicloById: vi.fn(),
    getAsignaturaById: vi.fn(),
  },
}));

const MOCK_CICLOS: CicloRecursos[] = [
  {
    id: 'ciclo-1',
    numero: 1,
    romano: 'I',
    etiqueta: 'I CICLO',
    etiquetaOrdinal: 'Primer Ciclo',
    asignaturas: [
      {
        id: 'biofisica',
        nombre: 'Biofísica',
        cicloNumero: 1,
        revistas: [
          {
            id: 'biofisica-rev-1',
            titulo: 'European Biophysics Journal',
            url: 'https://link.springer.com/journal/249/articles',
          },
        ],
        libros: [
          {
            id: 'biofisica-lib-1',
            cita: 'Hall JE, Hall ME. Guyton y Hall Textbook of medical physiology. 15th ed.',
            electronicoUrl: 'https://clinicalkey.urp.elogim.com/#!/browse/book/demo-1',
            bibliotecaUrl: 'https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75564',
          },
          {
            id: 'biofisica-lib-2',
            cita: 'Arteaga Martínez M. Embriología humana.',
            signatura: 'QS 604 A78 2014',
          },
        ],
      },
    ],
  },
  {
    id: 'ciclo-3',
    numero: 3,
    romano: 'III',
    etiqueta: 'III CICLO',
    etiquetaOrdinal: 'Tercer Ciclo',
    asignaturas: [
      {
        id: 'morfofisiologia-humana-i',
        nombre: 'Morfofisiología humana I',
        cicloNumero: 3,
        revistas: [],
        libros: [
          {
            id: 'morfo-lib-1',
            subarea: 'HISTOLOGÍA',
            cita: 'Pawlina W, Ross MH. Histología texto y atlas.',
            bibliotecaUrl: 'https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73205',
          },
          {
            id: 'morfo-lib-2',
            subarea: 'ANATOMÍA',
            cita: 'Drake RL. Gray anatomy for students.',
            electronicoUrl: 'https://clinicalkey.urp.elogim.com/#!/browse/book/demo-2',
          },
        ],
      },
    ],
  },
];

describe('CycleResourcesPage', () => {
  beforeAll(() => {
    window.scrollTo = vi.fn();
  });

  beforeEach(() => {
    vi.clearAllMocks();
    window.location.hash = '';
    vi.mocked(recursosPorCicloPort.getCiclos).mockResolvedValue(MOCK_CICLOS);
  });

  it('loads data from recursosPorCicloPort, updates summary and resets tab when switching to another cycle subject', async () => {
    render(<CycleResourcesPage />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Biofísica', level: 2 })).toBeInTheDocument();
    });

    expect(screen.getByText('European Biophysics Journal')).toBeInTheDocument();

    const electronicLink = screen.getByRole('link', { name: 'Abrir en electrónico' });
    expect(electronicLink).toHaveAttribute(
      'href',
      'https://clinicalkey.urp.elogim.com/#!/browse/book/demo-1'
    );
    expect(electronicLink).toHaveAttribute('target', '_blank');
    expect(electronicLink).toHaveAttribute('rel', 'noopener noreferrer');

    const opacLink = screen.getByRole('link', { name: 'Ver en biblioteca (OPAC)' });
    expect(opacLink).toHaveAttribute(
      'href',
      'https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75564'
    );

    expect(screen.queryByText('En electrónico')).not.toBeInTheDocument();
    expect(screen.queryByText('En biblioteca')).not.toBeInTheDocument();

    const soloElectronicoTab = screen.getByRole('tab', { name: /Solo Electrónico/i });
    fireEvent.click(soloElectronicoTab);
    expect(screen.queryByText(/Arteaga Martínez M/)).not.toBeInTheDocument();
    expect(screen.getByText(/Hall JE, Hall ME/)).toBeInTheDocument();

    const tercerCicloToggle = screen.getByRole('button', { name: /Tercer Ciclo/i });
    fireEvent.click(tercerCicloToggle);

    const morfoBtn = screen.getByRole('button', { name: /Morfofisiología humana I/i });
    fireEvent.click(morfoBtn);

    expect(
      screen.getByRole('heading', { name: 'Morfofisiología humana I', level: 2 })
    ).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Todos/i })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { name: 'HISTOLOGÍA', level: 4 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'ANATOMÍA', level: 4 })).toBeInTheDocument();

    const summaryCard = screen.getByText('Resumen de Colección').closest('div')?.parentElement as HTMLElement;
    expect(within(summaryCard).getByText('III CICLO')).toBeInTheDocument();
  });

  it('shows empty filter state and restores all items when clicking reset button', async () => {
    render(<CycleResourcesPage />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Biofísica', level: 2 })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Tercer Ciclo/i }));
    fireEvent.click(screen.getByRole('button', { name: /Morfofisiología humana I/i }));

    fireEvent.click(screen.getByRole('tab', { name: /Revistas/i }));
    expect(screen.getByText('Sin recursos para este filtro')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Mostrar todos los recursos' }));
    expect(screen.getByText(/Pawlina W, Ross MH/)).toBeInTheDocument();
  });

  it('copies physical signatura to clipboard and displays copied feedback', async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    render(<CycleResourcesPage />);

    await waitFor(() => {
      expect(screen.getByText('QS 604 A78 2014')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Copiar' }));

    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith('QS 604 A78 2014');
      expect(screen.getByText('Copiado')).toBeInTheDocument();
    });
  });

  it('renders graceful fallback when port fails instead of hanging on loading state', async () => {
    vi.mocked(recursosPorCicloPort.getCiclos).mockRejectedValue(new Error('Network down'));

    render(<CycleResourcesPage />);

    await waitFor(() => {
      expect(
        screen.getByText('No hay recursos bibliográficos disponibles por el momento')
      ).toBeInTheDocument();
    });
  });

  it('resolves #recursos-ciclo hash route inside App and renders CycleResourcesPage with footer', async () => {
    window.location.hash = '#recursos-ciclo';
    render(<App />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Biofísica', level: 2 })).toBeInTheDocument();
    });

    expect(
      screen.getByText(/Biblioteca Virtual y Especializada de la Facultad de Medicina Humana/i)
    ).toBeInTheDocument();
  });
});
