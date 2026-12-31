import { ConferenceSummary } from '../types';

export interface ConferenciasPort {
  getConferences(
    desde?: string,
    hasta?: string,
    signal?: AbortSignal
  ): Promise<ConferenceSummary[]>;
  getConferenceById(id: number, signal?: AbortSignal): Promise<ConferenceSummary>;
}
