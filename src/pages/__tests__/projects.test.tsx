import { describe, test, expect, afterEach, mock } from 'bun:test';
import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import { renderWithProviders, cleanup } from '../../test-utils';
import Projects from '../projects';
import {
  renderWithPortfolio,
  samplePortfolioManifest,
} from '../../test-fixtures/portfolio-content';

afterEach(() => {
  cleanup();
  mock.restore();
});

describe('Projects', () => {
  test('renders without crashing', () => {
    renderWithProviders(<Projects />);
  });

  test("renders the navigation bar with 'projects' active", () => {
    renderWithProviders(<Projects />);
    const nav = document.querySelector('.nav-background');
    const activeLink = nav!.querySelector('li.active a');
    expect(activeLink).toBeTruthy();
    expect(activeLink!.textContent).toBe('Projects');
  });

  test('renders navigation bar and footer links', () => {
    renderWithProviders(<Projects />);
    expect(screen.getAllByText('Home').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('About').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('Projects').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('Articles').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('Contact').length).toBeGreaterThanOrEqual(2);
  });

  test('displays the projects heading', () => {
    renderWithProviders(<Projects />);
    expect(
      screen.getByText(/Things I.*ve made trying to put my dent/),
    ).toBeInTheDocument();
  });

  test('displays the projects description', () => {
    renderWithProviders(<Projects />);
    expect(
      screen.getByText(/I.*ve worked on a variety of projects/),
    ).toBeInTheDocument();
  });

  test('renders all project cards', async () => {
    await renderWithPortfolio(<Projects />);
    for (const project of samplePortfolioManifest.projects) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }
  });

  test('uses the same decorative folder icon on every card', async () => {
    await renderWithPortfolio(<Projects />);

    const icons = [...document.querySelectorAll('.project-logo svg')];
    expect(icons).toHaveLength(samplePortfolioManifest.projects.length);
    for (const icon of icons) {
      expect(icon).toHaveAttribute('data-icon', 'folder-open');
      expect(icon).toHaveAttribute('aria-hidden', 'true');
    }
  });

  test('renders labelled GitHub icon links without making project cards links', async () => {
    await renderWithPortfolio(<Projects />);

    expect(document.querySelectorAll('.project > a')).toHaveLength(0);

    for (const project of samplePortfolioManifest.projects) {
      const githubAction = project.actions.find(
        (action) => action.label === 'GitHub',
      );
      expect(githubAction).toBeDefined();
      expect(
        screen.getByRole('link', {
          name: `GitHub: ${project.title}`,
        }),
      ).toHaveAttribute('href', githubAction!.link);
    }
  });

  test('applies accent color only to hovered project action icons', async () => {
    const stylesheet = await Bun.file(
      new URL('../../components/projects/styles/project.css', import.meta.url),
    ).text();

    expect(stylesheet).not.toContain('.project:hover .project-action');
    expect(stylesheet).toContain('.project-action:hover');
  });

  test('renders Pi Workflows with its description and actions', async () => {
    await renderWithPortfolio(<Projects />);

    const piWorkflows = samplePortfolioManifest.projects.find(
      (project) => project.title === 'Pi Workflows',
    );
    expect(piWorkflows).toBeDefined();
    expect(piWorkflows!.description).toBe(
      'A declarative, pauseable workflow harness for Pi.',
    );
    expect(
      screen.getByRole('link', { name: 'GitHub: Pi Workflows' }),
    ).toHaveAttribute('href', 'https://github.com/wichayutdew/pi-workflows');
    expect(
      screen.getByRole('link', { name: 'npm: Pi Workflows' }),
    ).toHaveAttribute(
      'href',
      'https://www.npmjs.com/package/@wichayutdew/pi-workflows',
    );
  });

  test('renders the footer', () => {
    renderWithProviders(<Projects />);
    const footer = screen.getByText(/All Rights Reserved/);
    expect(footer).toBeInTheDocument();
  });

  test('sets the correct page title', () => {
    renderWithProviders(<Projects />);
    expect(document.title).toContain('Projects');
  });
});
