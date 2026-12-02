import {SITE_CONFIG} from '../config/site';
import type {TranslationCopy} from '../i18n/translations';
import type {PlaceRequestResponse} from '../types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface PlaceRequestDraft {
  name: string;
  email: string;
  whenIdx: number;
  whoIdx: number;
  note: string;
  website: string;
}

export interface SanitizedPlaceRequest {
  name: string;
  email: string;
  when: string;
  who: string;
  note: string;
  website: string;
}

export type ValidationResult =
  | {ok: true; payload: SanitizedPlaceRequest; safeWhenIdx: number; safeWhoIdx: number}
  | {ok: false; error: string};

function sanitizeSingleLine(value: string, maxLength: number): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLength);
}

function sanitizeMultiline(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function validatePlaceRequest(
  draft: PlaceRequestDraft,
  copy: TranslationCopy['form'],
): ValidationResult {
  const cleanName = sanitizeSingleLine(draft.name, SITE_CONFIG.maxFieldLengths.name);
  const cleanEmail = sanitizeSingleLine(draft.email, SITE_CONFIG.maxFieldLengths.email);
  const cleanNote = sanitizeMultiline(draft.note, SITE_CONFIG.maxFieldLengths.note);

  if (cleanName.length < 2) {
    return {ok: false, error: copy.errorName};
  }

  if (!EMAIL_PATTERN.test(cleanEmail)) {
    return {ok: false, error: copy.errorEmail};
  }

  const safeWhenIdx =
    draft.whenIdx >= 0 && draft.whenIdx < copy.whenOptions.length ? draft.whenIdx : 0;
  const safeWhoIdx =
    draft.whoIdx >= 0 && draft.whoIdx < copy.whoOptions.length ? draft.whoIdx : 0;

  return {
    ok: true,
    safeWhenIdx,
    safeWhoIdx,
    payload: {
      name: cleanName,
      email: cleanEmail,
      when: copy.whenOptions[safeWhenIdx],
      who: copy.whoOptions[safeWhoIdx],
      note: cleanNote,
      website: draft.website.trim().slice(0, 120),
    },
  };
}

export type SubmissionResult =
  | {ok: true; referenceId: string}
  | {ok: false; error: string};

export async function submitPlaceRequest(
  payload: SanitizedPlaceRequest,
  copy: TranslationCopy['form'],
): Promise<SubmissionResult> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), SITE_CONFIG.requestTimeoutMs);

  try {
    const response = await fetch(SITE_CONFIG.placeRequestEndpoint, {
      method: 'POST',
      headers: {'Content-Type': 'text/plain;charset=utf-8'},
      body: JSON.stringify(payload),
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
    });

    const rawText = await response.text();
    let data: PlaceRequestResponse | null = null;
    try {
      data = JSON.parse(rawText) as PlaceRequestResponse;
    } catch {
      data = null;
    }

    if (!response.ok || !data?.ok || typeof data.id !== 'string' || !data.id.trim()) {
      return {ok: false, error: copy.errorGeneric};
    }

    return {ok: true, referenceId: data.id.trim().slice(0, 32)};
  } catch {
    return {ok: false, error: copy.errorNetwork};
  } finally {
    window.clearTimeout(timeoutId);
  }
}
