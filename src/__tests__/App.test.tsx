import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../app/App';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

// The footer is under test: page sections are stubbed out.
vi.mock('../app/components/Navbar', () => ({ Navbar: () => null }));
vi.mock('../app/components/Hero', () => ({ Hero: () => null }));
vi.mock('../app/components/Services', () => ({ Services: () => null }));
vi.mock('../app/components/BentoProjects', () => ({ BentoProjects: () => null }));
vi.mock('../app/components/Story', () => ({ Story: () => null }));
vi.mock('../app/components/Contact', () => ({ Contact: () => null }));

describe('App footer', () => {
  it('labels every social link with a translation key', () => {
    render(<App />);
    for (const key of ['email', 'linkedin', 'github', 'whatsapp']) {
      expect(screen.getByRole('link', { name: `footer.links.${key}` })).toBeInTheDocument();
    }
  });

  it('opens the email link in the same tab', () => {
    render(<App />);
    const email = screen.getByRole('link', { name: 'footer.links.email' });
    expect(email).toHaveAttribute('href', 'mailto:hi@jaicker.dev');
    expect(email).not.toHaveAttribute('target');
  });

  it('keeps external profiles opening in a new tab', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'footer.links.github' })).toHaveAttribute(
      'target',
      '_blank'
    );
  });
});
