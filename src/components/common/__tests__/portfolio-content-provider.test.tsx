import { afterEach, describe, expect, mock, spyOn, test } from 'bun:test';
import { act, cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import { publicManifestUrl } from '../../../data/portfolio-content';
import {
  PortfolioContentProvider,
  usePortfolioContent,
} from '../portfolio-content-provider';

import { samplePortfolioManifest } from '../../../test-fixtures/portfolio-content';

function ContentPreview() {
  const content = usePortfolioContent();
  if (content.status !== 'ready') return <p>{content.status}</p>;

  const { projects, articles, cv } = content;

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
  test('loads validated content from Blob', async () => {
    const fetch = spyOn(globalThis, 'fetch').mockResolvedValue(
      Response.json(samplePortfolioManifest),
    );

    renderPortfolio();

    expect(await screen.findByText('Pi Workflows')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0]?.[0]).toBe(publicManifestUrl);
    expect(
      screen.getByRole('link', {
        name: 'Install, set up, and use pi-workflows',
      }),
    ).toHaveAttribute('href', 'https://github.com/wichayutdew/pi-workflows');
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
  ])('marks content unavailable after %s', async (_reason, respond) => {
    spyOn(globalThis, 'fetch').mockImplementation(respond);

    await act(async () => {
      renderPortfolio();
    });

    expect(screen.getByText('unavailable')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'View my CV' })).toBeNull();
  });
});
