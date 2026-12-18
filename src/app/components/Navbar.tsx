import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, Sun, Moon } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../components/icons';
import { useTheme } from '../../hooks/useTheme';

const ICON_BASE_CLASS =
  'text-white hover:text-cyan-200 dark:text-muted-foreground transition-colors';
const ICON_CONTROL_CLASS = `${ICON_BASE_CLASS} dark:hover:text-foreground`;
const LINKEDIN_ICON_CLASS = `${ICON_BASE_CLASS} dark:hover:text-indigo-400`;

export function Navbar() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(newLang);
    try {
      localStorage.setItem('language', newLang);
    } catch {
      // localStorage unavailable, fallback to memory only
    }
  };

  const themeLabel =
    theme === 'dark'
      ? t('theme.switchToLight', 'Switch to light mode')
      : t('theme.switchToDark', 'Switch to dark mode');

  const navLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.projects'), href: '#projects' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gradient-to-r from-indigo-600/95 via-purple-600/95 to-fuchsia-600/95 backdrop-blur-md shadow-xl shadow-purple-600/25 border-b border-white/20 dark:bg-none dark:bg-background/80 dark:shadow-none dark:border-[var(--glass-border)] py-4'
          : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 shadow-lg shadow-purple-500/20 border-b border-white/15 dark:bg-none dark:bg-transparent dark:shadow-none dark:border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a
          href="#home"
          className="text-xl font-bold tracking-tighter text-white dark:text-foreground flex items-center gap-2"
        >
          <span className="text-cyan-300 dark:text-indigo-500">JL</span>
          <span className="hidden sm:inline">Jaicker Lozano</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6 text-sm font-medium text-white dark:text-muted-foreground">
            {navLinks.map(link => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-cyan-200 dark:hover:text-cyan-400 transition-colors duration-200 relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-300 dark:bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 border-l border-white/25 dark:border-[var(--glass-border)] pl-6">
            <button
              onClick={toggleLanguage}
              className={ICON_CONTROL_CLASS}
              title={t('language.switch')}
              aria-label={t('language.switch')}
            >
              <Globe size={18} />
            </button>
            <button
              onClick={toggleTheme}
              className={ICON_CONTROL_CLASS}
              title={themeLabel}
              aria-label={themeLabel}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              href="https://github.com/JaickerLozano"
              target="_blank"
              rel="noreferrer"
              className={ICON_CONTROL_CLASS}
              title={t('footer.links.github', 'GitHub profile')}
              aria-label={t('footer.links.github', 'GitHub profile')}
            >
              <GithubIcon size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/jaicker-rafael-lozano-flores-970197264/"
              target="_blank"
              rel="noreferrer"
              className={LINKEDIN_ICON_CLASS}
              title={t('footer.links.linkedin', 'LinkedIn profile')}
              aria-label={t('footer.links.linkedin', 'LinkedIn profile')}
            >
              <LinkedinIcon size={18} />
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden ${ICON_CONTROL_CLASS}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={t('nav.toggleMenu', 'Toggle mobile menu')}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-gradient-to-b from-purple-700 to-indigo-800 border-b border-white/20 dark:bg-none dark:bg-surface dark:border-[var(--glass-border)] overflow-hidden"
          >
            <ul className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map(link => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-white hover:text-cyan-200 dark:text-muted-foreground dark:hover:text-cyan-400 py-2"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
