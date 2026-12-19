import { describe, expect, test } from 'bun:test';
import { isPortfolioManifest } from '../portfolio-content';

const manifest = {
  schemaVersion: 1,
  revision: 'existing-release',
  projects: [
    {
      id: 'workflow-skills',
      title: 'Workflow Skills',
      description: 'Portable coding workflows',
      actions: [
        {
          label: 'GitHub',
          link: 'https://github.com/wichayutdew/workflow-skills',
        },
      ],
    },
  ],
  articles: [
    {
      id: 'homelab',
      title: 'My take on Home lab/Home server',
      description: 'How I built and run my Proxmox home server',
      link: 'https://github.com/wichayutdew/homelab',
    },
  ],
  cv: { path: 'cv.pdf' },
};

describe('portfolio manifest', () => {
  test('accepts listings with no project logos and a stable CV pathname', () => {
    expect(isPortfolioManifest(manifest)).toBe(true);
  });

  test('rejects unexpected CV paths and unsupported schema versions', () => {
    expect(
      isPortfolioManifest({ ...manifest, cv: { path: '../cv.pdf' } }),
    ).toBe(false);
    expect(isPortfolioManifest({ ...manifest, schemaVersion: 2 })).toBe(false);
  });

  test('rejects duplicate ids and unsafe links', () => {
    expect(
      isPortfolioManifest({
        ...manifest,
        projects: [...manifest.projects, ...manifest.projects],
      }),
    ).toBe(false);
    expect(
      isPortfolioManifest({
        ...manifest,
        articles: [{ ...manifest.articles[0], link: '//example.com' }],
      }),
    ).toBe(false);
    expect(
      isPortfolioManifest({
        ...manifest,
        articles: [{ ...manifest.articles[0], link: 'javascript:void(0)' }],
      }),
    ).toBe(false);
  });
});
