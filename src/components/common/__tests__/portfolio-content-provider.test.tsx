import { afterEach, describe, expect, mock, spyOn, test } from 'bun:test';
import { act, cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import { publicManifestUrl } from '../../../data/portfolio-content';
import {
  PortfolioContentProvider,
  usePortfolioContent,
} from '../portfolio-content-provider';

const manifest = {
  schemaVersion: 1,
  revision: 'test-release',
  projects: [
    {
      id: 'blob-project',
      title: 'Blob project',
      description: 'Published from Blob',
      actions: [
        { label: 'GitHub', link: 'https://github.com/wichayutdew/portfolio' },
      ],
    },
  ],
  articles: [
    {
      id: 'homelab',
      title: 'My take on Home lab/Home server',
      description: 'Home server setup',
      link: 'https://github.com/wichayutdew/homelab',
    },
  ],
  cv: { path: 'cv.pdf' },
};

function ContentPreview() {
  const { projects, articles, cv } = usePortfolioContent();

  return (
    <>
      <p>{projects[0]?.title}</p>
      <a href={articles[0]?.link}>{articles[0]?.title}</a>
      <a href={cv}>View my CV</a>
    </>
  );
}

function renderPortfolio() {
  return render(
    <PortfolioContentProvider>
      <ContentPreview />
    </PortfolioContentProvider>,
  );
}

afterEach(() => {
  cleanup();
  mock.restore();
});

describe('PortfolioContentProvider', () => {
  test('replaces the bundled content with validated Blob content', async () => {
    const fetch = spyOn(globalThis, 'fetch').mockResolvedValue(
      Response.json(manifest),
    );

    renderPortfolio();

    expect(await screen.findByText('Blob project')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0]?.[0]).toBe(publicManifestUrl);
    expect(
      screen.getByRole('link', { name: 'My take on Home lab/Home server' }),
    ).toHaveAttribute('href', 'https://github.com/wichayutdew/homelab');
    expect(screen.getByRole('link', { name: 'View my CV' })).toHaveAttribute(
      'href',
      new URL('cv.pdf', publicManifestUrl).href,
    );
  });

  test.each([
    [
      'a missing manifest',
      () => Promise.resolve(new Response(null, { status: 404 })),
    ],
    [
      'an invalid manifest',
      () => Promise.resolve(Response.json({ schemaVersion: 99 })),
    ],
    ['a network error', () => Promise.reject(new Error('Blob is unavailable'))],
  ])('keeps bundled content after %s', async (_reason, respond) => {
    spyOn(globalThis, 'fetch').mockImplementation(respond);

    await act(async () => {
      renderPortfolio();
    });

    expect(screen.getByText('Pi Workflows')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'View my CV' }),
    ).not.toHaveAttribute('href', new URL('cv.pdf', publicManifestUrl).href);
  });
});
