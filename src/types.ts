export type PageRoute = 'home' | 'experience';

export type LegalDoc = 'imprint' | 'privacy' | null;

export interface PlaceRequestResponse {
  ok: boolean;
  id?: string;
  receivedAt?: string;
  error?: string;
}
