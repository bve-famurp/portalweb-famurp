export type {
  CicloNumeroRomano,
  RevistaRecurso,
  LibroRecurso,
  AsignaturaRecursos,
  CicloRecursos,
  AsignaturaConCiclo,
  ResumenCicloRecursos,
} from './types/cycleResources.types';

export type { RecursosPorCicloPort } from './ports/recursosPorCiclo.port';
export { recursosPorCicloPort } from './adapters';
export { computeCicloResumen } from './adapters/staticRecursosPorCicloAdapter';
