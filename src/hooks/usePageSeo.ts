import { useEffect } from 'react';

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  jsonLd?: Record<string, unknown>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageSeo({ title, description, path, jsonLd }: SeoConfig) {
  useEffect(() => {
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const normalizedPath = path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
    const canonicalUrl = `https://5digital.net${normalizedPath}`;
    upsertMeta('property', 'og:url', canonicalUrl);

    // Enforce self-referencing canonical tag on every route
    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    // Do NOT emit hreflang tags across English-only country pages until localized translations exist
    document
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((node) => node.remove());

    const existingRouteScript = document.getElementById('seo-json-ld-route');
    if (jsonLd) {
      let scriptEl = existingRouteScript as HTMLScriptElement | null;
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.type = 'application/ld+json';
        scriptEl.id = 'seo-json-ld-route';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(jsonLd);
    } else if (existingRouteScript) {
      existingRouteScript.remove();
    }
  }, [title, description, path, jsonLd]);
}
