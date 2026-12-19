import { spyOn } from 'bun:test';
import { act } from '@testing-library/react';
import type { ReactElement } from 'react';

import { PortfolioContentProvider } from '../components/common/portfolio-content-provider';
import { renderWithProviders } from '../test-utils';

export const samplePortfolioManifest = {
  schemaVersion: 1,
  revision: 'test-release',
  projects: [
    {
      id: 'pi-workflows',
      title: 'Pi Workflows',
      description: 'A declarative, pauseable workflow harness for Pi.',
      actions: [
        {
          label: 'GitHub',
          link: 'https://github.com/wichayutdew/pi-workflows',
        },
        {
          label: 'npm',
          link: 'https://www.npmjs.com/package/@wichayutdew/pi-workflows',
        },
      ],
    },
    {
      id: 'portfolio',
      title: 'Portfolio',
      description: 'A portfolio project',
      actions: [
        { label: 'GitHub', link: 'https://github.com/wichayutdew/portfolio' },
      ],
    },
  ],
  articles: [
    {
      id: 'pi-guide',
      title: 'Install, set up, and use pi-workflows',
      description: 'Setup guide',
      link: 'https://github.com/wichayutdew/pi-workflows',
    },
    {
      id: 'arch-guide',
      title: 'Install Arch Linux with Limine, Ly, and Hyprland',
      description: 'Installation notes',
      link: 'https://github.com/wichayutdew/dotfiles-arch/blob/master/README.md',
    },
    {
      id: 'homelab',
      title: 'My take on Home lab/Home server',
      description: 'Home server setup',
      link: 'https://github.com/wichayutdew/homelab',
    },
  ],
  cv: { path: 'cv.pdf' },
};

export async function renderWithPortfolio(ui: ReactElement) {
  spyOn(globalThis, 'fetch').mockResolvedValue(
    Response.json(samplePortfolioManifest),
  );

  await act(async () => {
    renderWithProviders(
      <PortfolioContentProvider>{ui}</PortfolioContentProvider>,
    );
  });
}
