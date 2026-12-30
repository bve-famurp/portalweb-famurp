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

export { CollectionSummaryCard } from './components/CollectionSummaryCard';
export { CycleSidebarAccordion } from './components/CycleSidebarAccordion';
export { BookResourceCard } from './components/BookResourceCard';
export { SubjectResourcesDetail } from './components/SubjectResourcesDetail';
export type { ResourceFilterTab } from './components/SubjectResourcesDetail';
