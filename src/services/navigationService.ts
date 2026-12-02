import {SITE_CONFIG} from '../config/site';
import {TRANSLATIONS, type Language} from '../i18n/translations';
import type {LegalDoc, PageRoute} from '../types';

export interface RouteState {
  page: PageRoute;
  sectionId?: string;
  legal: LegalDoc;
}

export function readRouteFromLocation(): RouteState {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash.replace(/^#/, '');

  if (pathname === '/experience') {
    return {
      page: 'experience',
      sectionId: hash === 'request' ? 'request' : undefined,
      legal: null,
    };
  }
  if (pathname === '/impressum') {
    return {page: 'home', legal: 'imprint'};
  }
  if (pathname === '/datenschutz') {
    return {page: 'home', legal: 'privacy'};
  }
  return {
    page: 'home',
    sectionId: hash === 'request' ? 'request' : undefined,
    legal: null,
  };
}

export function buildPageUrl(page: PageRoute, sectionId?: string): string {
  const basePath = page === 'experience' ? '/experience' : '/';
  return sectionId ? `${basePath}#${sectionId}` : basePath;
}

export function pushUrlIfChanged(targetUrl: string): void {
  const currentUrl = `${window.location.pathname}${window.location.hash}`;
  if (currentUrl !== targetUrl) {
    window.history.pushState(null, '', targetUrl);
  }
}

export function scrollToSection(sectionId?: string, behavior: ScrollBehavior = 'smooth'): void {
  if (sectionId) {
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({behavior, block: 'start'});
      }
    });
  } else {
    window.scrollTo({top: 0, behavior});
  }
}

export function syncDocumentMetadata(page: PageRoute, legal: LegalDoc, lang: Language): void {
  const copy = TRANSLATIONS[lang];
  document.documentElement.lang = lang;

  const title =
    legal === 'imprint'
      ? copy.meta.imprintTitle
      : legal === 'privacy'
        ? copy.meta.privacyTitle
        : page === 'experience'
          ? copy.meta.experienceTitle
          : copy.meta.homeTitle;

  const description =
    page === 'experience' ? copy.meta.experienceDescription : copy.meta.homeDescription;

  document.title = title;

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', description);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', description);

  const twTitle = document.querySelector('meta[name="twitter:title"]');
  if (twTitle) twTitle.setAttribute('content', title);

  const twDesc = document.querySelector('meta[name="twitter:description"]');
  if (twDesc) twDesc.setAttribute('content', description);

  const canonicalHref = `${window.location.origin}${window.location.pathname}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalHref);

  let ogUrl = document.querySelector('meta[property="og:url"]');
  if (!ogUrl) {
    ogUrl = document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    document.head.appendChild(ogUrl);
  }
  ogUrl.setAttribute('content', canonicalHref);

  const jsonLdScript = document.querySelector('script[type="application/ld+json"]');
  if (jsonLdScript) {
    jsonLdScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      description: copy.meta.structuredDescription,
      email: SITE_CONFIG.contactEmail,
      areaServed: {
        '@type': 'Place',
        name: copy.meta.structuredArea,
      },
    });
  }
}
