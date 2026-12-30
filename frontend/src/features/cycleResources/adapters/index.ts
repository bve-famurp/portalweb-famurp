import { RecursosPorCicloPort } from '../ports/recursosPorCiclo.port';
import { StaticRecursosPorCicloAdapter } from './staticRecursosPorCicloAdapter';

export const recursosPorCicloPort: RecursosPorCicloPort =
  new StaticRecursosPorCicloAdapter();
