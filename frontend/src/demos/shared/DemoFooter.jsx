import React from 'react';
import { useDemoTheme } from '../context/DemoThemeContext';

const DemoFooter = ({ columns = [], social = [] }) => {
  const { theme } = useDemoTheme();
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: 'var(--demo-bg-card)', borderTop: '1px solid var(--demo-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{theme.logo}</span>
              <span className="text-lg font-bold" style={{ color: 'var(--demo-text)' }}>{theme.logoText}</span>
            </div>
            <p className="text-sm" style={{ color: 'var(--demo-text-muted)' }}>{theme.tagline}</p>
          </div>
          {columns.map((col, i) => (
            <div key={i}>
              <h4 className="text-sm font-semibold mb-4" style={{ color: 'var(--demo-text)' }}>{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <a href={link.href} className="text-sm transition-colors hover:opacity-80" style={{ color: 'var(--demo-text-muted)' }}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid var(--demo-border)' }}>
          <p className="text-xs" style={{ color: 'var(--demo-text-muted)' }}>
            © {year} {theme.logoText}. Demo por AusAuth.
          </p>
          {social.length > 0 && (
            <div className="flex gap-4">
              {social.map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:opacity-80" style={{ color: 'var(--demo-text-muted)' }}>
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default DemoFooter;
