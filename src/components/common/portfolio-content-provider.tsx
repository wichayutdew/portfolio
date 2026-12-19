import { createContext, use, useEffect, useState, type ReactNode } from 'react';

import INFO from '../../data/user';
import myArticles from '../../data/articles';
import {
  isPortfolioManifest,
  publicManifestUrl,
  type ArticleListing,
  type ProjectListing,
} from '../../data/portfolio-content';

interface PortfolioContent {
  projects: ProjectListing[];
  articles: ArticleListing[];
  cv: string;
}

const bundledContent: PortfolioContent = {
  projects: INFO.projects.list,
  articles: myArticles,
  cv: INFO.main.cv,
};

const PortfolioContentContext = createContext(bundledContent);

function PortfolioContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState(bundledContent);

  useEffect(() => {
    const controller = new AbortController();
    const loadContent = async () => {
      const response = await fetch(publicManifestUrl, {
        cache: 'no-cache',
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(3000)]),
      });
      if (!response.ok) return;

      const data: unknown = await response.json();
      if (controller.signal.aborted || !isPortfolioManifest(data)) return;

      setContent({
        projects: data.projects,
        articles: data.articles,
        cv: new URL(data.cv.path, publicManifestUrl).href,
      });
    };

    void loadContent().catch(() => {});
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
