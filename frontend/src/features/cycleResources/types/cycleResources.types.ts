export type CicloNumeroRomano =
  | 'I'
  | 'II'
  | 'III'
  | 'IV'
  | 'V'
  | 'VI'
  | 'VII'
  | 'VIII'
  | 'IX'
  | 'X'
  | 'XI'
  | 'XII'
  | 'XIII';

export interface RevistaRecurso {
  id: string;
  titulo: string;
  url: string;
}

export interface LibroRecurso {
  id: string;
  cita: string;
  subarea?: string;
  electronicoUrl?: string;
  bibliotecaUrl?: string;
  signatura?: string;
}

export interface AsignaturaRecursos {
  id: string;
  nombre: string;
  cicloNumero: number;
  revistas: RevistaRecurso[];
  libros: LibroRecurso[];
}

export interface CicloRecursos {
  id: string;
  numero: number;
  romano: CicloNumeroRomano;
  etiqueta: string;
  etiquetaOrdinal: string;
  asignaturas: AsignaturaRecursos[];
}

export interface AsignaturaConCiclo {
  ciclo: CicloRecursos;
  asignatura: AsignaturaRecursos;
}

export interface ResumenCicloRecursos {
  totalAsignaturas: number;
  totalRevistas: number;
  totalLibros: number;
}
