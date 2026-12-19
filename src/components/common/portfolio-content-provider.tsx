import { createContext, use, useEffect, useState, type ReactNode } from 'react';

import {
  isPortfolioManifest,
  publicManifestUrl,
  type ArticleListing,
  type ProjectListing,
} from '../../data/portfolio-content';

type PortfolioContent =
  | { status: 'loading' | 'unavailable' }
  | {
      status: 'ready';
      projects: ProjectListing[];
      articles: ArticleListing[];
      cv: string;
    };

const loadingContent: PortfolioContent = { status: 'loading' };
const PortfolioContentContext = createContext<PortfolioContent>(loadingContent);

function PortfolioContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<PortfolioContent>(loadingContent);

  useEffect(() => {
    const controller = new AbortController();
    const loadContent = async () => {
      const response = await fetch(publicManifestUrl, {
        cache: 'no-cache',
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(3000)]),
      });
      if (!response.ok) throw new Error('Could not load portfolio content.');

      const data: unknown = await response.json();
      if (!isPortfolioManifest(data)) {
        throw new Error('Invalid portfolio content.');
      }
      if (controller.signal.aborted) return;

      setContent({
        status: 'ready',
        projects: data.projects,
        articles: data.articles,
        cv: new URL(data.cv.path, publicManifestUrl).href,
      });
    };

    void loadContent().catch(() => {
      if (!controller.signal.aborted) setContent({ status: 'unavailable' });
    });
    return () => controller.abort();
  }, []);

  return (
    <PortfolioContentContext value={content}>
      {children}
    </PortfolioContentContext>
  );
}

function usePortfolioContent() {
  return use(PortfolioContentContext);
}

export { PortfolioContentProvider, usePortfolioContent };
