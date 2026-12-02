import { describe, it, expect } from 'vitest';
import { basesDeDatosAdapter, StaticBasesDeDatosAdapter } from '../adapters/staticBasesDeDatosAdapter';
import { getDatabaseLogoUrl } from '../data/databasesData';
import { STATIC_DATABASES } from '../data/staticDatabasesData';

describe('StaticBasesDeDatosAdapter', () => {
  it('instantiates correctly and implements BasesDeDatosPort', () => {
    expect(basesDeDatosAdapter).toBeInstanceOf(StaticBasesDeDatosAdapter);
  });

  it('retrieves all 41 active medical databases', async () => {
    const activeStaticDatabases = STATIC_DATABASES.filter((d) => d.isActive === true);
    const databases = await basesDeDatosAdapter.getDatabases();
    expect(databases).toHaveLength(41);
    expect(databases).toHaveLength(activeStaticDatabases.length);
    databases.forEach((db, idx) => {
      expect(db.id).toBe(activeStaticDatabases[idx].id);
      expect(db.rawId).toBe(activeStaticDatabases[idx].rawId);
      expect(db.isActive).toBe(true);
      expect(Array.isArray(db.cursos)).toBe(true);
    });
  });

  it('ensures each database has valid webp logoFile, resolved logoUrl and required fields', async () => {
    const databases = await basesDeDatosAdapter.getDatabases();
    databases.forEach((db) => {
      expect(db.id).toBeTruthy();
      expect(db.title).toBeTruthy();
      expect(db.description).toBeTruthy();
      expect(['Suscripción URP', 'Acceso Abierto']).toContain(db.accessType);
      expect(db.logoFile).toMatch(/\.webp$/);
      expect(db.logoUrl).toMatch(/^\/logos_bd\/.+\.webp$/);
      expect(db.accessUrl).toMatch(/^https?:\/\//);
      expect(Array.isArray(db.cursos)).toBe(true);
    });
  });

  it('retrieves maximum 15 active databases for the hexagonal molecular matrix', async () => {
    const hex = await basesDeDatosAdapter.getMatrizHexagonal();
    expect(hex.length).toBeLessThanOrEqual(15);
    expect(hex.length).toBeGreaterThan(0);
    hex.forEach((item) => {
      expect(item.isActive).toBe(true);
      expect(item.mostrarEnHexagonos === true || item.isFeatured === true).toBe(true);
    });
  });

  it('excludes inactive databases from getDatabases, getMatrizHexagonal, and getDatabaseById', async () => {
    const inactiveIds = [
      '5minute-consult',
      'health-library-clerkship',
      'biodigital',
      'ebooksdeovid',
      'revistasovid',
    ];
    const inactiveRawIds = [8, 9, 10, 16, 17];

    const databases = await basesDeDatosAdapter.getDatabases();
    const hex = await basesDeDatosAdapter.getMatrizHexagonal();

    databases.forEach((db) => {
      expect(db.isActive).toBe(true);
      expect(inactiveIds).not.toContain(db.id);
    });

    hex.forEach((db) => {
      expect(db.isActive).toBe(true);
      expect(inactiveIds).not.toContain(db.id);
    });

    for (const id of inactiveIds) {
      expect(await basesDeDatosAdapter.getDatabaseById(id)).toBeNull();
      expect(await basesDeDatosAdapter.getDatabaseById(`db-${id}`)).toBeNull();
    }

    for (const rawId of inactiveRawIds) {
      expect(await basesDeDatosAdapter.getDatabaseById(rawId)).toBeNull();
      expect(await basesDeDatosAdapter.getDatabaseById(`db-${rawId}`)).toBeNull();
    }
  });

  it('retrieves database by string id or rawId', async () => {
    const byId = await basesDeDatosAdapter.getDatabaseById('clinicalkey-espanol');
    expect(byId).not.toBeNull();
    expect(byId?.title).toBe('ClinicalKey Español');

    const byPrefixedId = await basesDeDatosAdapter.getDatabaseById('db-clinicalkey-espanol');
    expect(byPrefixedId).not.toBeNull();
    expect(byPrefixedId?.title).toBe('ClinicalKey Español');

    const byRawId = await basesDeDatosAdapter.getDatabaseById(1);
    expect(byRawId).not.toBeNull();
    expect(byRawId?.rawId).toBe(1);

    const nonExistent = await basesDeDatosAdapter.getDatabaseById('non-existent-id');
    expect(nonExistent).toBeNull();
  });

  it('normalizes logo URLs accurately to webp static paths', () => {
    expect(getDatabaseLogoUrl('accessmedicina-espanol.png')).toBe(
      '/logos_bd/accessmedicina-espanol.webp'
    );
    expect(getDatabaseLogoUrl('/api/static/logos_bd/pubmed.png')).toBe(
      '/logos_bd/pubmed.webp'
    );
    expect(getDatabaseLogoUrl('/logos_bd/dynamedex.webp')).toBe(
      '/logos_bd/dynamedex.webp'
    );
    expect(getDatabaseLogoUrl('ebooksdeovid.jpg')).toBe(
      '/logos_bd/ebooksdeovid.webp'
    );
    expect(getDatabaseLogoUrl('https://example.com/logo.png')).toBe(
      'https://example.com/logo.png'
    );
    expect(getDatabaseLogoUrl('')).toBe('');
    expect(getDatabaseLogoUrl(undefined)).toBe('');
    expect(getDatabaseLogoUrl(null)).toBe('');
  });
});
