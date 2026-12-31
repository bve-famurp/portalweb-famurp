import { getVpsApiBase } from '../../../core/apiConfig';
import { BoletinPort } from '../ports/boletin.port';
import { BoletinSlide } from '../types/boletinSlide.types';

const CACHE_TTL_MS = 3 * 60 * 1000;

const resolveImageUrl = (url: string): string => {
  if (!url) {
    return '';
  }
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  const base = getVpsApiBase();
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return `${base}${cleanPath}`;
};

export class LegacyBoletinAdapter implements BoletinPort {
  private cachedSlides: BoletinSlide[] | null = null;
  private cacheExpiresAt = 0;

  clearCache(): void {
    this.cachedSlides = null;
    this.cacheExpiresAt = 0;
  }

  async getSlides(): Promise<BoletinSlide[]> {
    const now = Date.now();
    if (this.cachedSlides && now < this.cacheExpiresAt) {
      return this.cachedSlides.map((slide) => ({ ...slide }));
    }

    try {
      const base = getVpsApiBase();
      const response = await fetch(`${base}/api/boletinslides`, {
        cache: 'no-store',
      });
      if (!response.ok) {
        return [];
      }
      const data: unknown = await response.json();
      if (Array.isArray(data)) {
        const resolved = (data as BoletinSlide[]).map((slide) => ({
          ...slide,
          imagenUrl: resolveImageUrl(slide.imagenUrl),
        }));
        this.cachedSlides = resolved;
        this.cacheExpiresAt = now + CACHE_TTL_MS;
        return resolved.map((slide) => ({ ...slide }));
      }
      return [];
    } catch {
      return [];
    }
  }
}

export const boletinAdapter = new LegacyBoletinAdapter();
