export const publicManifestUrl =
  'https://wcpthd3ccsncxtvk.public.blob.vercel-storage.com/portfolio-content.json';
export const homelabArticlePath = '/articles/getting-started-with-homelabbing';

export interface ArticleListing {
  id?: string;
  title: string;
  description: string;
  link: string;
}

export interface ProjectAction {
  label: 'GitHub' | 'npm';
  link: string;
}

export interface ProjectListing {
  id?: string;
  title: string;
  description: string;
  actions: ProjectAction[];
}

type ListedProject = ProjectListing & { id: string };
type ListedArticle = ArticleListing & { id: string };

interface PortfolioManifest {
  schemaVersion: 1;
  revision: string;
  projects: ListedProject[];
  articles: ListedArticle[];
  cv: { path: 'cv.pdf' };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isHttpsUrl(value: unknown): value is string {
  if (!hasText(value)) return false;

  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}

function isProjectAction(value: unknown): value is ProjectAction {
  return (
    isRecord(value) &&
    (value.label === 'GitHub' || value.label === 'npm') &&
    isHttpsUrl(value.link)
  );
}

function isProject(value: unknown): value is ListedProject {
  return (
    isRecord(value) &&
    hasText(value.id) &&
    hasText(value.title) &&
    hasText(value.description) &&
    Array.isArray(value.actions) &&
    value.actions.length > 0 &&
    value.actions.every(isProjectAction) &&
    new Set(value.actions.map(({ label }) => label)).size ===
      value.actions.length
  );
}

function isArticle(value: unknown): value is ListedArticle {
  return (
    isRecord(value) &&
    hasText(value.id) &&
    hasText(value.title) &&
    hasText(value.description) &&
    (value.link === homelabArticlePath || isHttpsUrl(value.link))
  );
}

function isListing<T extends { id: string }>(
  value: unknown,
  isItem: (item: unknown) => item is T,
): value is T[] {
  return (
    Array.isArray(value) &&
    value.every(isItem) &&
    new Set(value.map(({ id }) => id)).size === value.length
  );
}

export function isPortfolioManifest(
  value: unknown,
): value is PortfolioManifest {
  return (
    isRecord(value) &&
    value.schemaVersion === 1 &&
    hasText(value.revision) &&
    isListing(value.projects, isProject) &&
    isListing(value.articles, isArticle) &&
    value.articles.filter(({ link }) => link === homelabArticlePath).length <=
      1 &&
    isRecord(value.cv) &&
    value.cv.path === 'cv.pdf'
  );
}
