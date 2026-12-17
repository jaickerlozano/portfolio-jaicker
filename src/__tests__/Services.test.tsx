import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Services } from '../app/components/Services';

const MOTION_PROPS = ['initial', 'animate', 'transition', 'whileInView', 'viewport'];
const cleanMotionProps = (props: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(props).filter(([key]) => !MOTION_PROPS.includes(key)));

// i18n is not initialized in tests: t() returns the key, or a list for returnObjects.
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: { returnObjects?: boolean }) =>
      options?.returnObjects ? [`${key}.a`, `${key}.b`] : key,
  }),
}));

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

describe('Services', () => {
  it('renders the process banner from translation keys', () => {
    render(<Services />);
    expect(screen.getByText('services.banner.title')).toBeInTheDocument();
    expect(screen.getByText('services.banner.description')).toBeInTheDocument();
    expect(screen.getByText('services.banner.cta').closest('a')).toHaveAttribute(
      'href',
      '#contact'
    );
  });

  it('renders the points and stack of every service card', () => {
    render(<Services />);
    expect(screen.getAllByText(/\.points\.a$/)).toHaveLength(3);
    expect(screen.getAllByText(/\.stack\.b$/)).toHaveLength(3);
  });
});
