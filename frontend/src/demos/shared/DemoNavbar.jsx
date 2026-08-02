import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useDemoTheme } from '../context/DemoThemeContext';

const DemoNavbar = ({ links = [], actions = [] }) => {
  const { theme, isDark, setIsDark } = useDemoTheme();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav
      className="fixed top-[28px] left-0 right-0 z-50 transition-all duration-300"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(16px)', borderBottom: '1px solid var(--demo-border)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to={location.pathname.split('/').slice(0, 3).join('/') || '/'} className="flex items-center gap-2">
            <span className="text-2xl">{theme.logo}</span>
            <span className="text-lg font-bold" style={{ color: 'var(--demo-text)' }}>{theme.logoText}</span>
          </Link>

          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors hover:opacity-80"
              style={{ color: 'var(--demo-text-muted)', border: '1px solid var(--demo-border)' }}
            >
              ← AusAuth
            </Link>
            <Link
              to="/demos"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors hover:opacity-80"
              style={{ color: 'var(--demo-text-muted)', border: '1px solid var(--demo-border)' }}
            >
              Demos
            </Link>
            <div className="h-4 w-px" style={{ background: 'var(--demo-border)' }} />
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors hover:opacity-80"
                style={{ color: 'var(--demo-text-muted)' }}
              >
                {link.label}
              </a>
            ))}
            {actions.map((action, i) => (
              <button key={i} onClick={action.onClick} className="text-sm font-medium" style={{ color: 'var(--demo-primary)' }}>
                {action.label}
              </button>
            ))}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg transition-colors"
              style={{ color: 'var(--demo-text-muted)' }}
              aria-label="Toggle theme"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            style={{ color: 'var(--demo-text)' }}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t"
            style={{ borderColor: 'var(--demo-border)', background: 'var(--demo-bg)' }}
          >
            <div className="px-4 py-4 space-y-3">
              <Link to="/" className="block text-sm font-medium py-2" style={{ color: 'var(--demo-primary)' }}>
                ← Volver a AusAuth
              </Link>
              <Link to="/demos" className="block text-sm font-medium py-2" style={{ color: 'var(--demo-text)' }}>
                Todas las demos
              </Link>
              {links.map((link) => (
                <a key={link.href} href={link.href} className="block text-sm font-medium py-2" style={{ color: 'var(--demo-text)' }}>
                  {link.label}
                </a>
              ))}
              {actions.map((action, i) => (
                <button key={i} onClick={action.onClick} className="block text-sm font-medium py-2" style={{ color: 'var(--demo-primary)' }}>
                  {action.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default DemoNavbar;
