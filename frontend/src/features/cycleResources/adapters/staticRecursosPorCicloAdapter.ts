import { RecursosPorCicloPort } from '../ports/recursosPorCiclo.port';
import {
  AsignaturaConCiclo,
  AsignaturaRecursos,
  CicloRecursos,
  ResumenCicloRecursos,
} from '../types/cycleResources.types';
import { STATIC_RECURSOS_CICLO } from '../data/staticRecursosCicloData';

const cloneAsignatura = (asignatura: AsignaturaRecursos): AsignaturaRecursos => ({
  ...asignatura,
  revistas: asignatura.revistas.map((revista) => ({ ...revista })),
  libros: asignatura.libros.map((libro) => ({ ...libro })),
});

const cloneCiclo = (ciclo: CicloRecursos): CicloRecursos => ({
  ...ciclo,
  asignaturas: ciclo.asignaturas.map(cloneAsignatura),
});

export const computeCicloResumen = (ciclo: CicloRecursos): ResumenCicloRecursos => {
  return ciclo.asignaturas.reduce<ResumenCicloRecursos>(
    (acc, asignatura) => ({
      totalAsignaturas: acc.totalAsignaturas + 1,
      totalRevistas: acc.totalRevistas + asignatura.revistas.length,
      totalLibros: acc.totalLibros + asignatura.libros.length,
    }),
    { totalAsignaturas: 0, totalRevistas: 0, totalLibros: 0 }
  );
};

export class StaticRecursosPorCicloAdapter implements RecursosPorCicloPort {
  private readonly ciclosOrdenados: CicloRecursos[];

  constructor(sourceCiclos: readonly CicloRecursos[] = STATIC_RECURSOS_CICLO) {
    this.ciclosOrdenados = [...sourceCiclos]
      .map(cloneCiclo)
      .sort((a, b) => a.numero - b.numero);
  }

  getCiclos(): Promise<CicloRecursos[]> {
    return Promise.resolve(this.ciclosOrdenados.map(cloneCiclo));
  }

  getCicloById(cicloId: string | number): Promise<CicloRecursos | null> {
    if (typeof cicloId === 'number') {
      if (!Number.isInteger(cicloId)) {
        return Promise.resolve(null);
      }
      const matchByNumber = this.ciclosOrdenados.find((c) => c.numero === cicloId);
      return Promise.resolve(matchByNumber ? cloneCiclo(matchByNumber) : null);
    }

    const normalized = cicloId.trim().toLowerCase();
    if (!normalized) {
      return Promise.resolve(null);
    }

    const match = this.ciclosOrdenados.find(
      (c) =>
        c.id.toLowerCase() === normalized ||
        String(c.numero) === normalized ||
        c.romano.toLowerCase() === normalized ||
        c.etiqueta.toLowerCase() === normalized ||
        c.etiquetaOrdinal.toLowerCase() === normalized
    );

    return Promise.resolve(match ? cloneCiclo(match) : null);
  }

  getAsignaturaById(asignaturaId: string): Promise<AsignaturaConCiclo | null> {
    const normalized = asignaturaId.trim().toLowerCase();
    if (!normalized) {
      return Promise.resolve(null);
    }

    for (const ciclo of this.ciclosOrdenados) {
      const found = ciclo.asignaturas.find((a) => a.id.toLowerCase() === normalized);
      if (found) {
        return Promise.resolve({
          ciclo: cloneCiclo(ciclo),
          asignatura: cloneAsignatura(found),
        });
      }
    }

    return Promise.resolve(null);
  }
}

export const recursosPorCicloAdapter = new StaticRecursosPorCicloAdapter();
