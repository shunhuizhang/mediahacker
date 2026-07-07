import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const { theme } = useTheme();
  const location = useLocation();

  const navItems = [
    { path: '/', label: t.common.home },
    { path: '/analyze', label: t.common.analyze },
    { path: '/radar', label: t.common.radar },
    { path: '/tutorial', label: t.common.scriptEngine },
    { path: '/pricing', label: t.common.pricing },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-5 sm:px-8 py-4 sm:py-5 flex flex-row justify-between items-center bg-primary/80 backdrop-blur-md border-b border-color">
        <Link to="/" className="flex flex-row gap-3">
          <span className="text-[21px] sm:text-[26px] tracking-tight text-primary font-medium select-none">MediaHacker&trade;</span>
          <span className="text-[22px] sm:text-[27px] text-emerald-500 select-none font-bold tracking-tight mb-1">&gt;_</span>
        </Link>

        <nav className="hidden md:flex flex-row text-[23px]">
          {navItems.map((item, index) => (
            <div key={item.path} className="flex items-center">
              {index > 0 && <span className="opacity-40 text-muted mx-2">/</span>}
              <Link
                to={item.path}
                className={`relative px-3 py-2 rounded-lg transition-all duration-250 ease-out ${
                  isActive(item.path)
                    ? 'text-accent'
                    : 'text-secondary hover:text-accent hover:bg-accent/10'
                }`}
              >
                {item.label}
                {isActive(item.path) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-accent rounded-full" />
                )}
              </Link>
            </div>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>

        <div className="md:hidden flex items-center gap-3">
          <ThemeSwitcher />
          <LanguageSwitcher />
          <button 
            className="w-6 h-6 flex flex-col justify-center items-center gap-1.5"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className={`w-6 h-[2px] text-secondary transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`w-6 h-[2px] text-secondary transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-[2px] text-secondary transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, pointerEvents: 'none' }}
            animate={{ opacity: 1, pointerEvents: 'auto' }}
            exit={{ opacity: 0, pointerEvents: 'none' }}
            className="fixed inset-0 z-[9] bg-primary/95 backdrop-blur-sm md:hidden"
          >
            <nav className="flex flex-col items-center justify-center h-full gap-6 text-3xl">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`relative px-6 py-3 rounded-xl transition-all duration-250 ease-out ${
                    isActive(item.path)
                      ? 'text-accent bg-accent/10'
                      : 'text-secondary hover:text-accent hover:bg-accent/10'
                  }`}
                >
                  {item.label}
                  {isActive(item.path) && (
                    <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-0.5 bg-accent rounded-full" />
                  )}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}