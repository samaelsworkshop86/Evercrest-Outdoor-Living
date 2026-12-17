import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { NAV_ITEMS, type PageRoute } from '../data/navigation';

interface RouterContextValue {
  route: PageRoute;
  preselectedService: string | null;
  navigate: (to: PageRoute, options?: { service?: string; sectionId?: string }) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const VALID_ROUTES: PageRoute[] = ['/', '/services', '/our-work', '/about-contact'];

function parseHashLocation(): { route: PageRoute; service: string | null; sectionId: string | null } {
  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash || rawHash === '/') {
    return { route: '/', service: null, sectionId: null };
  }

  const [pathAndQuery, anchor] = rawHash.split('#');
  const [rawPath, queryStr] = pathAndQuery.split('?');
  const normalizedPath = (rawPath.startsWith('/') ? rawPath : `/${rawPath}`) as PageRoute;
  const route = VALID_ROUTES.includes(normalizedPath) ? normalizedPath : '/';

  let service: string | null = null;
  if (queryStr) {
    const params = new URLSearchParams(queryStr);
    service = params.get('service');
  }

  return { route, service, sectionId: anchor || null };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => parseHashLocation(), []);
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [preselectedService, setPreselectedService] = useState<string | null>(initial.service);

  const syncFromHash = useCallback(() => {
    const parsed = parseHashLocation();
    setRoute(parsed.route);
    setPreselectedService(parsed.service);
    if (parsed.sectionId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(parsed.sectionId!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/');
    }
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [syncFromHash]);

  useEffect(() => {
    const meta = NAV_ITEMS.find((item) => item.route === route) ?? NAV_ITEMS[0];
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);

    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) ogTitleTag.setAttribute('content', meta.title);

    const ogDescTag = document.querySelector('meta[property="og:description"]');
    if (ogDescTag) ogDescTag.setAttribute('content', meta.description);
  }, [route]);

  const navigate = useCallback(
    (to: PageRoute, options?: { service?: string; sectionId?: string }) => {
      const query = options?.service ? `?service=${encodeURIComponent(options.service)}` : '';
      const anchor = options?.sectionId ? `#${options.sectionId}` : '';
      const targetHash = `#${to}${query}${anchor}`;

      if (window.location.hash === targetHash) {
        if (options?.sectionId) {
          const el = document.getElementById(options.sectionId);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      window.location.hash = targetHash;
    },
    []
  );

  return (
    <RouterContext.Provider value={{ route, preselectedService, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
