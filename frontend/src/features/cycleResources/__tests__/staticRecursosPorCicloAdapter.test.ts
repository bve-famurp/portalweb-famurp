import { describe, it, expect } from 'vitest';
import {
  recursosPorCicloPort,
  computeCicloResumen,
  type CicloRecursos,
} from '../index';
import {
  StaticRecursosPorCicloAdapter,
  recursosPorCicloAdapter,
} from '../adapters/staticRecursosPorCicloAdapter';

const OPAC_HOST_PATTERN = /biblioteca\.urp\.edu\.pe\/abnopac/i;
const ABSOLUTE_URL_PATTERN = /^https?:\/\/\S+$/;

describe('RecursosPorCicloPort & StaticRecursosPorCicloAdapter', () => {
  it('wires the public port facade to the static adapter and fulfills the port contract', async () => {
    expect(recursosPorCicloPort).toBeInstanceOf(StaticRecursosPorCicloAdapter);
    expect(recursosPorCicloAdapter).toBeInstanceOf(StaticRecursosPorCicloAdapter);

    const ciclos = await recursosPorCicloPort.getCiclos();
    expect(ciclos.length).toBeGreaterThan(0);

    const firstCycle = ciclos[0];
    const resolvedCycle = await recursosPorCicloPort.getCicloById(firstCycle.id);
    expect(resolvedCycle).toEqual(firstCycle);

    const firstSubject = firstCycle.asignaturas[0];
    const resolvedSubject = await recursosPorCicloPort.getAsignaturaById(firstSubject.id);
    expect(resolvedSubject).not.toBeNull();
    expect(resolvedSubject?.ciclo.id).toBe(firstCycle.id);
    expect(resolvedSubject?.asignatura).toEqual(firstSubject);
  });

  it('returns defensive deep clones so consumer mutations never corrupt the adapter state', async () => {
    const firstRead = await recursosPorCicloPort.getCiclos();
    const originalCycleLabel = firstRead[0].etiqueta;
    const originalCourseName = firstRead[0].asignaturas[0].nombre;
    const originalBookCount = firstRead[0].asignaturas[0].libros.length;

    firstRead[0].etiqueta = 'MUTADO';
    firstRead[0].asignaturas[0].nombre = 'CURSO MUTADO';
    firstRead[0].asignaturas[0].libros.pop();
    firstRead.pop();

    const secondRead = await recursosPorCicloPort.getCiclos();
    expect(secondRead[0].etiqueta).toBe(originalCycleLabel);
    expect(secondRead[0].asignaturas[0].nombre).toBe(originalCourseName);
    expect(secondRead[0].asignaturas[0].libros).toHaveLength(originalBookCount);

    const bySubject = await recursosPorCicloPort.getAsignaturaById(
      secondRead[0].asignaturas[0].id
    );
    if (bySubject) {
      bySubject.asignatura.nombre = 'OTRA MUTACION';
      bySubject.ciclo.etiqueta = 'OTRO CICLO';
    }

    const verifyBySubject = await recursosPorCicloPort.getAsignaturaById(
      secondRead[0].asignaturas[0].id
    );
    expect(verifyBySubject?.asignatura.nombre).toBe(originalCourseName);
    expect(verifyBySubject?.ciclo.etiqueta).toBe(originalCycleLabel);
  });

  it('always delivers cycles sorted ascending by numero even when initialized with unordered data', async () => {
    const unorderedMock: CicloRecursos[] = [
      {
        id: 'ciclo-10',
        numero: 10,
        romano: 'X',
        etiqueta: 'X CICLO',
        etiquetaOrdinal: 'Décimo Ciclo',
        asignaturas: [],
      },
      {
        id: 'ciclo-2',
        numero: 2,
        romano: 'II',
        etiqueta: 'II CICLO',
        etiquetaOrdinal: 'Segundo Ciclo',
        asignaturas: [],
      },
      {
        id: 'ciclo-5',
        numero: 5,
        romano: 'V',
        etiqueta: 'V CICLO',
        etiquetaOrdinal: 'Quinto Ciclo',
        asignaturas: [],
      },
    ];

    const customAdapter = new StaticRecursosPorCicloAdapter(unorderedMock);
    const result = await customAdapter.getCiclos();

    expect(result.map((c) => c.numero)).toEqual([2, 5, 10]);
  });

  it('resolves cycles flexibly by id, number, roman numeral, label, or ordinal and handles invalid inputs safely', async () => {
    const bySlug = await recursosPorCicloPort.getCicloById('ciclo-3');
    const byNum = await recursosPorCicloPort.getCicloById(3);
    const byNumStr = await recursosPorCicloPort.getCicloById(' 3 ');
    const byRoman = await recursosPorCicloPort.getCicloById('iii');
    const byLabel = await recursosPorCicloPort.getCicloById('III CICLO');
    const byOrdinal = await recursosPorCicloPort.getCicloById('tercer ciclo');

    expect(bySlug).not.toBeNull();
    expect(byNum).toEqual(bySlug);
    expect(byNumStr).toEqual(bySlug);
    expect(byRoman).toEqual(bySlug);
    expect(byLabel).toEqual(bySlug);
    expect(byOrdinal).toEqual(bySlug);

    expect(await recursosPorCicloPort.getCicloById('')).toBeNull();
    expect(await recursosPorCicloPort.getCicloById('   ')).toBeNull();
    expect(await recursosPorCicloPort.getCicloById('ciclo-99')).toBeNull();
    expect(await recursosPorCicloPort.getCicloById(Number.NaN)).toBeNull();
    expect(await recursosPorCicloPort.getCicloById(2.5)).toBeNull();

    expect(await recursosPorCicloPort.getAsignaturaById('')).toBeNull();
    expect(await recursosPorCicloPort.getAsignaturaById('asignatura-inexistente')).toBeNull();
  });

  it('computes accurate collection summary totals for cycles with and without resources', async () => {
    const cicloUno = await recursosPorCicloPort.getCicloById(1);
    expect(cicloUno).not.toBeNull();

    const resumen = computeCicloResumen(cicloUno!);
    const expectedJournals = cicloUno!.asignaturas.reduce((sum, a) => sum + a.revistas.length, 0);
    const expectedBooks = cicloUno!.asignaturas.reduce((sum, a) => sum + a.libros.length, 0);

    expect(resumen).toEqual({
      totalAsignaturas: cicloUno!.asignaturas.length,
      totalRevistas: expectedJournals,
      totalLibros: expectedBooks,
    });

    const emptyCycle: CicloRecursos = {
      id: 'ciclo-vacio',
      numero: 1,
      romano: 'I',
      etiqueta: 'I CICLO',
      etiquetaOrdinal: 'Primer Ciclo',
      asignaturas: [],
    };
    expect(computeCicloResumen(emptyCycle)).toEqual({
      totalAsignaturas: 0,
      totalRevistas: 0,
      totalLibros: 0,
    });
  });

  it('enforces structural and URL routing invariants across the entire dataset to prevent UI regressions', async () => {
    const ciclos = await recursosPorCicloPort.getCiclos();
    const seenCycleIds = new Set<string>();
    const seenSubjectIds = new Set<string>();
    const seenResourceIds = new Set<string>();

    let hasDualAccessBook = false;
    let hasSignaturaBook = false;
    let hasSubareaBook = false;
    let foundConvertedOpacTitn73368 = 0;

    for (let i = 0; i < ciclos.length; i++) {
      const ciclo = ciclos[i];
      expect(seenCycleIds.has(ciclo.id)).toBe(false);
      seenCycleIds.add(ciclo.id);

      if (i > 0) {
        expect(ciclo.numero).toBeGreaterThan(ciclos[i - 1].numero);
      }

      for (const asignatura of ciclo.asignaturas) {
        expect(seenSubjectIds.has(asignatura.id)).toBe(false);
        seenSubjectIds.add(asignatura.id);
        expect(asignatura.cicloNumero).toBe(ciclo.numero);
        expect(asignatura.nombre.trim().length).toBeGreaterThan(0);

        for (const revista of asignatura.revistas) {
          expect(seenResourceIds.has(revista.id)).toBe(false);
          seenResourceIds.add(revista.id);
          expect(revista.titulo.trim().length).toBeGreaterThan(0);
          expect(revista.url).toMatch(ABSOLUTE_URL_PATTERN);
          expect(revista.url).not.toMatch(/docs\.google\.com/i);
        }

        for (const libro of asignatura.libros) {
          expect(seenResourceIds.has(libro.id)).toBe(false);
          seenResourceIds.add(libro.id);
          expect(libro.cita.trim().length).toBeGreaterThan(0);

          const hasAccess = Boolean(libro.electronicoUrl || libro.bibliotecaUrl || libro.signatura);
          expect(hasAccess).toBe(true);

          if (libro.electronicoUrl) {
            expect(libro.electronicoUrl).toMatch(ABSOLUTE_URL_PATTERN);
            expect(libro.electronicoUrl).not.toMatch(OPAC_HOST_PATTERN);
            expect(libro.electronicoUrl).not.toMatch(/docs\.google\.com/i);
          }

          if (libro.bibliotecaUrl) {
            expect(libro.bibliotecaUrl).toMatch(ABSOLUTE_URL_PATTERN);
            expect(libro.bibliotecaUrl).toMatch(OPAC_HOST_PATTERN);
            if (libro.bibliotecaUrl.includes('TITN=73368')) {
              foundConvertedOpacTitn73368 += 1;
            }
          }

          if (libro.electronicoUrl && libro.bibliotecaUrl) {
            hasDualAccessBook = true;
          }
          if (libro.signatura && libro.signatura.trim().length > 0) {
            hasSignaturaBook = true;
          }
          if (libro.subarea && libro.subarea.trim().length > 0) {
            hasSubareaBook = true;
          }
        }
      }
    }

    expect(hasDualAccessBook).toBe(true);
    expect(hasSignaturaBook).toBe(true);
    expect(hasSubareaBook).toBe(true);
    expect(foundConvertedOpacTitn73368).toBe(1);
  });
});
