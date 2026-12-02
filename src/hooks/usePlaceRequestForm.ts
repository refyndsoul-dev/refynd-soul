import {useEffect, useState, type FormEvent} from 'react';
import type {TranslationCopy} from '../i18n/translations';
import {
  submitPlaceRequest,
  validatePlaceRequest,
} from '../services/placeRequestService';

export interface SubmittedRequestSummary {
  name: string;
  email: string;
  whenIdx: number;
  whoIdx: number;
  referenceId: string;
}

export function usePlaceRequestForm(copy: TranslationCopy['form']) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whenIdx, setWhenIdx] = useState(0);
  const [whoIdx, setWhoIdx] = useState(0);
  const [note, setNote] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedRequestSummary | null>(null);

  useEffect(() => {
    setError(null);
  }, [copy]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const validation = validatePlaceRequest(
      {name, email, whenIdx, whoIdx, note, website},
      copy,
    );

    if (!validation.ok) {
      setError(validation.error);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitPlaceRequest(validation.payload, copy);
      if (!result.ok) {
        setError(result.error);
        return;
      }

      setSubmitted({
        name: validation.payload.name,
        email: validation.payload.email,
        whenIdx: validation.safeWhenIdx,
        whoIdx: validation.safeWhoIdx,
        referenceId: result.referenceId,
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setSubmitted(null);
    setName('');
    setEmail('');
    setWhenIdx(0);
    setWhoIdx(0);
    setNote('');
    setWebsite('');
    setError(null);
  }

  return {
    fields: {name, email, whenIdx, whoIdx, note, website},
    setters: {setName, setEmail, setWhenIdx, setWhoIdx, setNote, setWebsite},
    submitting,
    error,
    submitted,
    handleSubmit,
    handleReset,
  };
}
