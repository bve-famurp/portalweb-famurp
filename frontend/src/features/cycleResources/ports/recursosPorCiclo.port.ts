import {
  AsignaturaConCiclo,
  CicloRecursos,
} from '../types/cycleResources.types';

export interface RecursosPorCicloPort {
  getCiclos(): Promise<CicloRecursos[]>;
  getCicloById(cicloId: string | number): Promise<CicloRecursos | null>;
  getAsignaturaById(asignaturaId: string): Promise<AsignaturaConCiclo | null>;
}
