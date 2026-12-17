import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Story } from '../app/components/Story';

const MOTION_PROPS = ['initial', 'animate', 'transition', 'whileInView', 'viewport'];
const cleanMotionProps = (props: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(props).filter(([key]) => !MOTION_PROPS.includes(key)));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: { children: React.ReactNode }) => (
      <div {...cleanMotionProps(props)}>{children}</div>
    ),
  },
}));

describe('Story', () => {
  it('uses a translated alt text for the profile photo', () => {
    render(<Story />);
    expect(screen.getByRole('img')).toHaveAttribute('alt', 'story.photoAlt');
  });

  it('renders the three micro-cards', () => {
    render(<Story />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3);
  });
});
