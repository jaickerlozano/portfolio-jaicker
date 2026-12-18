import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Navbar } from '../app/components/Navbar';

let currentTheme: 'light' | 'dark' = 'dark';
const mockToggleTheme = vi.fn();

// Mock de react-i18next: respeta valores por defecto cuando el componente los provee
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, defaultValue?: string) => defaultValue || key,
    i18n: {
      language: 'es',
      changeLanguage: vi.fn(),
    },
  }),
}));

// Mock del hook de tema
vi.mock('../hooks/useTheme', () => ({
  useTheme: () => ({
    theme: currentTheme,
    toggleTheme: mockToggleTheme,
  }),
}));

// Mock de motion/react para simplificar animaciones en tests
vi.mock('motion/react', () => ({
  motion: {
    nav: ({ children, ...props }: { children: React.ReactNode }) => (
      <nav {...props}>{children}</nav>
    ),
    div: ({ children, ...props }: { children: React.ReactNode }) => (
      <div {...props}>{children}</div>
    ),
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe('Navbar', () => {
  beforeEach(() => {
    currentTheme = 'dark';
    mockToggleTheme.mockClear();
  });

  it('renders navigation links', () => {
    render(<Navbar />);
    expect(screen.getByText('nav.home')).toBeInTheDocument();
    expect(screen.getByText('nav.services')).toBeInTheDocument();
    expect(screen.getByText('nav.projects')).toBeInTheDocument();
    expect(screen.getByText('nav.about')).toBeInTheDocument();
    expect(screen.getByText('nav.contact')).toBeInTheDocument();
  });

  it('toggles mobile menu and updates aria-expanded on click', () => {
    render(<Navbar />);
    // Inicialmente solo el menú desktop renderiza los links (el móvil está cerrado)
    expect(screen.getAllByText('nav.home')).toHaveLength(1);

    const toggleButton = screen.getByRole('button', { name: /toggle mobile menu/i });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleButton);

    // Al abrirse el menú móvil, cada link aparece dos veces (desktop + mobile)
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByText('nav.home')).toHaveLength(2);
    expect(screen.getAllByText('nav.about')).toHaveLength(2);
    expect(screen.getAllByText('nav.contact')).toHaveLength(2);

    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getAllByText('nav.home')).toHaveLength(1);
  });

  it('renders theme toggle with dark mode label and triggers toggleTheme', () => {
    render(<Navbar />);
    const themeButton = screen.getByRole('button', { name: /switch to light mode/i });
    expect(themeButton).toHaveAttribute('title', 'Switch to light mode');
    fireEvent.click(themeButton);
    expect(mockToggleTheme).toHaveBeenCalledTimes(1);
  });

  it('renders theme toggle with light mode label when theme is light', () => {
    currentTheme = 'light';
    render(<Navbar />);
    const themeButton = screen.getByRole('button', { name: /switch to dark mode/i });
    expect(themeButton).toHaveAttribute('title', 'Switch to dark mode');
  });

  it('renders language toggle button', () => {
    render(<Navbar />);
    expect(screen.getByRole('button', { name: /language\.switch/i })).toBeInTheDocument();
  });

  it('renders accessible social links and vibrant light mode gradient classes', () => {
    render(<Navbar />);
    expect(screen.getByRole('link', { name: 'GitHub profile' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn profile' })).toBeInTheDocument();

    const nav = screen.getByRole('navigation');
    expect(nav.className).toContain('from-indigo-600');
    expect(nav.className).toContain('via-purple-600');
    expect(nav.className).toContain('to-fuchsia-600');
    expect(nav.className).toContain('dark:bg-none');
  });
});
