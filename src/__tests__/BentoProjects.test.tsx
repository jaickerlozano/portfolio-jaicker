import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BentoProjects } from '../app/components/BentoProjects';

// Helper para eliminar props de animación que no reconoce el DOM
const MOTION_PROPS = [
  'initial',
  'animate',
  'exit',
  'transition',
  'whileInView',
  'viewport',
  'whileHover',
  'whileTap',
  'whileFocus',
  'whileDrag',
  'layout',
  'layoutId',
];

const cleanMotionProps = (props: Record<string, unknown>) => {
  return Object.fromEntries(Object.entries(props).filter(([key]) => !MOTION_PROPS.includes(key)));
};

// i18n is not initialized in tests: t() returns the key, plus the interpolated
// title when given, so accessible names stay unique per project.
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: { title?: string }) =>
      options?.title ? `${key} ${options.title}` : key,
  }),
}));

// Mock de motion/react
vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: { children: React.ReactNode }) => (
      <div {...cleanMotionProps(props)}>{children}</div>
    ),
    h2: ({ children, ...props }: { children: React.ReactNode }) => (
      <h2 {...cleanMotionProps(props)}>{children}</h2>
    ),
    p: ({ children, ...props }: { children: React.ReactNode }) => (
      <p {...cleanMotionProps(props)}>{children}</p>
    ),
  },
}));

describe('BentoProjects', () => {
  // i18n is not initialized in tests, so t() returns the translation keys.
  it('renders projects section', () => {
    render(<BentoProjects />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('projects.title');
  });

  it('renders all project cards', () => {
    render(<BentoProjects />);
    const projectCards = screen.getAllByRole('heading', { level: 3 });
    expect(projectCards.length).toBeGreaterThanOrEqual(5);
  });

  it('renders project images/videos', () => {
    render(<BentoProjects />);
    const images = screen.queryAllByRole('img');
    const videos = screen.queryAllByRole('video');
    expect(images.length + videos.length).toBeGreaterThan(0);
  });

  it('renders GitHub and live demo links', () => {
    render(<BentoProjects />);
    const githubLinks = screen.getAllByRole('link', { name: /^projects\.aria\.viewCode / });
    expect(githubLinks.length).toBeGreaterThan(0);

    const demoLinks = screen.getAllByRole('link', { name: /^projects\.aria\.liveDemo / });
    expect(demoLinks.length).toBeGreaterThan(0);
  });

  it('features the Concilia Comunidades client project first, with its live demo', () => {
    render(<BentoProjects />);
    const headings = screen.getAllByRole('heading', { level: 3 });
    expect(headings[0]).toHaveTextContent('projects.items.concilia.title');

    expect(screen.getByText('projects.items.concilia.clientBadge')).toBeInTheDocument();

    const demo = screen.getByRole('link', {
      name: 'projects.aria.liveDemo projects.items.concilia.title',
    });
    expect(demo).toHaveAttribute('href', 'https://conciliaciones.jaicker.dev');
  });

  it('links the Concilia card to its LinkedIn launch post', () => {
    render(<BentoProjects />);
    const post = screen.getByRole('link', {
      name: 'projects.aria.viewPost projects.items.concilia.title',
    });
    expect(post).toHaveAttribute(
      'href',
      'https://www.linkedin.com/feed/update/urn:li:activity:7537561005271293952/'
    );
    expect(post).toHaveTextContent('projects.viewPost');
  });
});
