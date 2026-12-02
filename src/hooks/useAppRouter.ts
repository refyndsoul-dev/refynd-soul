import {useCallback, useEffect, useState} from 'react';
import type {Language} from '../i18n/translations';
import {
  buildPageUrl,
  pushUrlIfChanged,
  readRouteFromLocation,
  scrollToSection,
  syncDocumentMetadata,
  type RouteState,
} from '../services/navigationService';
import type {LegalDoc, PageRoute} from '../types';

export function useAppRouter(language: Language) {
  const [route, setRoute] = useState<RouteState>(() => readRouteFromLocation());

  const navigate = useCallback((nextPage: PageRoute, sectionId?: string) => {
    pushUrlIfChanged(buildPageUrl(nextPage, sectionId));
    setRoute({page: nextPage, sectionId, legal: null});
    scrollToSection(sectionId, 'smooth');
  }, []);

  const openLegal = useCallback((doc: Exclude<LegalDoc, null>) => {
    const targetPath = doc === 'imprint' ? '/impressum' : '/datenschutz';
    pushUrlIfChanged(targetPath);
    setRoute((prev) => ({...prev, legal: doc}));
  }, []);

  const closeLegal = useCallback(() => {
    const fallbackPath = route.page === 'experience' ? '/experience' : '/';
    if (
      window.location.pathname === '/impressum' ||
      window.location.pathname === '/datenschutz'
    ) {
      pushUrlIfChanged(fallbackPath);
    }
    setRoute((prev) => ({...prev, legal: null}));
  }, [route.page]);

  useEffect(() => {
    syncDocumentMetadata(route.page, route.legal, language);
  }, [route.page, route.legal, language]);

  useEffect(() => {
    if (route.sectionId) {
      scrollToSection(route.sectionId, 'auto');
    }
  }, [route.sectionId]);

  useEffect(() => {
    function handlePopState() {
      const next = readRouteFromLocation();
      setRoute(next);
      if (next.sectionId) {
        scrollToSection(next.sectionId, 'smooth');
      }
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return {route, navigate, openLegal, closeLegal};
}
